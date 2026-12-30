#!/usr/bin/env python3
"""
CMAT — Essências Pedagógicas em Tipografia Matemática (100% Offline)
Reescreve os 292 quadros principais com texto editorial mais claro, direto e
memorável, convertendo expressões LaTeX ($...$) para HTML matemático nativo
CMAT (.m-inline, .m-var, .frac, .m-sqrt, <sup>, <sub>) — ZERO CDNs externos.

Total: 292 ramos (114 no 7º + 89 no 8º + 89 no 9º).
Prof. Pedro Ivo Brasil
"""
from __future__ import annotations

import html as html_mod
import re

COMANDOS_SIMPLES = {
    r"\neq": "≠",
    r"\le": "≤",
    r"\leq": "≤",
    r"\ge": "≥",
    r"\geq": "≥",
    r"\approx": "≈",
    r"\pm": "±",
    r"\mp": "∓",
    r"\cdot": "·",
    r"\times": "×",
    r"\div": "÷",
    r"\in": "∈",
    r"\notin": "∉",
    r"\subset": "⊂",
    r"\cap": "∩",
    r"\cup": "∪",
    r"\emptyset": "∅",
    r"\infty": "∞",
    r"\iff": "⇔",
    r"\Leftrightarrow": "⇔",
    r"\Rightarrow": "⇒",
    r"\to": "→",
    r"\perp": "⊥",
    r"\parallel": "∥",
    r"\circ": "°",
    r"\prime": "′",
    r"\dprime": "″",
    r"\alpha": "α",
    r"\beta": "β",
    r"\gamma": "γ",
    r"\Delta": "Δ",
    r"\Omega": "Ω",
    r"\pi": "π",
    r"\angle": "∠",
    r"\sim": "∼",
    r"\cong": "≅",
    r"\dots": "…",
    r"\ldots": "…",
    r"\sum": "∑",
    r"\max": "máx",
    r"\min": "mín",
    r"\sen": "sen",
    r"\cos": "cos",
    r"\tg": "tg",
    r"\left": "",
    r"\right": "",
    r"\,": " ",
    r"\;": " ",
    r"\{": "{",
    r"\}": "}",
    r"\%": "%",
}

MAPA_BB = {"N": "ℕ", "Z": "ℤ", "Q": "ℚ", "R": "ℝ", "I": "𝕀"}


def _ler_grupo(s: str, pos: int) -> tuple[str, int]:
    """Lê {...} com suporte a chaves aninhadas ou 1 token simples."""
    while pos < len(s) and s[pos].isspace():
        pos += 1
    if pos >= len(s):
        return "", pos
    if s[pos] == "{":
        prof = 0
        ini = pos + 1
        while pos < len(s):
            if s[pos] == "{" and (pos == 0 or s[pos - 1] != "\\"):
                prof += 1
            elif s[pos] == "}" and (pos == 0 or s[pos - 1] != "\\"):
                prof -= 1
                if prof == 0:
                    return s[ini:pos], pos + 1
            pos += 1
        return s[ini:], pos
    if s[pos] == "\\":
        m = re.match(r"\\[A-Za-z]+|\\.", s[pos:])
        if m:
            return m.group(0), pos + len(m.group(0))
    return s[pos], pos + 1


def _converter_math(expr: str) -> str:
    """Converte um trecho interno de $...$ para HTML matemático CMAT."""
    out: list[str] = []
    i = 0
    n = len(expr)
    while i < n:
        ch = expr[i]
        if ch == "\\":
            if expr.startswith(r"\frac", i) and (i + 5 == n or not expr[i + 5].isalpha()):
                num, i = _ler_grupo(expr, i + 5)
                den, i = _ler_grupo(expr, i)
                out.append(
                    f'<span class="frac"><span class="num">{_converter_math(num)}</span>'
                    f'<span class="den">{_converter_math(den)}</span></span>'
                )
                continue
            if expr.startswith(r"\sqrt", i) and (i + 5 == n or not expr[i + 5].isalpha()):
                j = i + 5
                while j < n and expr[j].isspace():
                    j += 1
                idx_html = ""
                if j < n and expr[j] == "[":
                    fim = expr.find("]", j + 1)
                    if fim != -1:
                        idx_txt = expr[j + 1 : fim].strip()
                        idx_html = f'<sup class="m-sqrt-idx">{_converter_math(idx_txt)}</sup>'
                        j = fim + 1
                corpo, i = _ler_grupo(expr, j)
                out.append(
                    f'<span class="m-sqrt">{idx_html}<span class="m-sqrt-sinal">√</span>'
                    f'<span class="m-sqrt-corpo">{_converter_math(corpo)}</span></span>'
                )
                continue
            if expr.startswith(r"\mathbb", i) and (i + 7 == n or not expr[i + 7].isalpha()):
                grp, i = _ler_grupo(expr, i + 7)
                sym = MAPA_BB.get(grp.strip(), html_mod.escape(grp.strip()))
                out.append(f'<span class="m-bb">{sym}</span>')
                continue
            if expr.startswith(r"\text", i) and (i + 5 == n or not expr[i + 5].isalpha()):
                grp, i = _ler_grupo(expr, i + 5)
                out.append(f'<span class="m-text">{html_mod.escape(grp)}</span>')
                continue
            if expr.startswith(r"\overline", i) and (i + 9 == n or not expr[i + 9].isalpha()):
                grp, i = _ler_grupo(expr, i + 9)
                out.append(f'<span class="m-over">{_converter_math(grp)}</span>')
                continue
            # Outros comandos simples
            m = re.match(r"\\[A-Za-z]+|\\.", expr[i:])
            if m:
                cmd = m.group(0)
                if cmd in COMANDOS_SIMPLES:
                    out.append(COMANDOS_SIMPLES[cmd])
                    i += len(cmd)
                    continue
                raise ValueError(f"Comando LaTeX desconhecido: {cmd!r} em {expr!r}")
        if ch == "^":
            grp, i = _ler_grupo(expr, i + 1)
            out.append(f"<sup>{_converter_math(grp)}</sup>")
            continue
        if ch == "_":
            grp, i = _ler_grupo(expr, i + 1)
            out.append(f"<sub>{_converter_math(grp)}</sub>")
            continue
        if ch == "-":
            out.append("−")
            i += 1
            continue
        if ch.isalpha() and ord(ch) < 128:
            # Palavra curta conhecida (sen, cos, tg, log, MMC, MDC) fica reta
            m_pal = re.match(r"[A-Za-z]+", expr[i:])
            pal = m_pal.group(0) if m_pal else ch
            if pal in ("sen", "cos", "tg", "log", "MMC", "MDC", "CO", "CA", "Hip", "AB", "CD", "BC", "AD", "EF", "GH", "PA", "PB", "OPV", "AA", "LAL", "LLL", "ALA"):
                out.append(f'<span class="m-fn">{pal}</span>')
                i += len(pal)
                continue
            # Letras individuais em itálico matemático
            out.append(f'<span class="m-var">{ch}</span>')
            i += 1
            continue
        if ch in "<>&":
            out.append(html_mod.escape(ch, quote=False))
            i += 1
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def tex_para_html_cmat(texto: str) -> str:
    """Converte uma frase com trechos $...$ para HTML matemático 100% offline."""
    partes: list[str] = []
    pos = 0
    for m in re.finditer(r"\$([^$]+)\$", texto):
        if m.start() > pos:
            partes.append(html_mod.escape(texto[pos : m.start()], quote=False))
        math_html = _converter_math(m.group(1))
        partes.append(f'<span class="m-inline">{math_html}</span>')
        pos = m.end()
    if pos < len(texto):
        partes.append(html_mod.escape(texto[pos:], quote=False))
    return "".join(partes)


def tex_para_texto_plano(texto: str) -> str:
    """Gera fallback textual limpo sem markup para acessibilidade/busca."""
    html = tex_para_html_cmat(texto)
    # Preserva barra nas frações verticais ao remover tags
    html = re.sub(
        r'<span class="frac"><span class="num">(.*?)</span><span class="den">(.*?)</span></span>',
        lambda m: f"{re.sub(r'<[^>]+>', '', m.group(1))}/{re.sub(r'<[^>]+>', '', m.group(2))}",
        html,
    )
    txt = re.sub(r"<[^>]+>", "", html)
    return html_mod.unescape(re.sub(r"\s+", " ", txt).strip())


# =========================================================================
# 292 ESSÊNCIAS PEDAGÓGICAS (ESCRITAS COM $...$ LaTeX)
# =========================================================================

ESSENCIAS_LATEX: dict[tuple[str, str], str] = {
    # =========================================================================
    # 7º ANO — 114 ramos (Cap. 1 é o piloto manual preservado)
    # =========================================================================
    ("7ano-l01-cap-02", "ramo-1"): "Sinais iguais: soma e conserva. Sinais opostos: subtrai e mantém o sinal do maior módulo.",
    ("7ano-l01-cap-02", "ramo-2"): "Subtrair é somar o oposto — transforme toda diferença em adição: $a - b = a + (-b)$.",
    ("7ano-l01-cap-02", "ramo-3"): "Multiplique os módulos: sinais iguais geram positivo ($+$); sinais diferentes geram negativo ($-$).",

    ("7ano-l01-cap-03", "ramo-1"): "Vale a mesma regra de sinais do produto; atenção absoluta: a divisão por $0$ não existe.",
    ("7ano-l01-cap-03", "ramo-2"): "Expoente par dá $+$ e ímpar mantém o sinal da base. Cuidado: $(-a)^2 \\neq -a^2$.",
    ("7ano-l01-cap-03", "ramo-3"): "Encontra o inteiro não negativo cujo quadrado é o radicando; raiz par de negativo não existe em $\\mathbb{Z}$ (ex.: $\\sqrt{-a}$, $a > 0$).",

    ("7ano-l01-cap-04", "ramo-1"): "Siga a hierarquia: $(\\;)$ → $[\\;]$ → $\\{\\;\\}$; depois potências/raízes, $\\times\\,\\div$ e $+\\,-$.",
    ("7ano-l01-cap-04", "ramo-2"): "Múltiplo vem da tabuada inteira; divisor parte exatamente o número com resto igual a $0$.",
    ("7ano-l01-cap-04", "ramo-3"): "Todo inteiro $> 1$ se fatora de modo único como um produto de números primos.",

    ("7ano-l01-cap-05", "ramo-1"): "Menor múltiplo comum positivo (sem o $0$): multiplique todos os fatores da fatoração simultânea.",
    ("7ano-l01-cap-05", "ramo-2"): "Maior divisor comum: multiplique apenas os primos que dividem todos os números juntos.",
    ("7ano-l01-cap-05", "ramo-3"): "Encontros periódicos pedem MMC; dividir em partes iguais máximas pede MDC.",

    ("7ano-l01-geo-cap-01", "ramo-1"): "O eixo funciona como espelho: dobrando a figura sobre ele, as duas metades coincidem.",
    ("7ano-l01-geo-cap-01", "ramo-2"): "Reflexão na origem $(0, 0)$ inverte ambos os sinais: $(x, y) \\to (-x, -y)$.",
    ("7ano-l01-geo-cap-01", "ramo-3"): "Espelhar no eixo $x$ troca $y$ por $-y$; espelhar no eixo $y$ troca $x$ por $-x$.",
    ("7ano-l01-geo-cap-01", "ramo-4"): "Multiplicar $(x, y)$ por $k > 0$ amplia ($k > 1$) ou reduz ($0 < k < 1$) mantendo o formato.",
    ("7ano-l01-geo-cap-01", "ramo-5"): "Compor duas reflexões seguidas produz um movimento equivalente de translação ou rotação.",

    ("7ano-l02-cap-06", "ramo-1"): "Reúne todo número da forma $\\frac{a}{b}$ ($a \\in \\mathbb{Z},\\, b \\in \\mathbb{Z}^*$): frações, decimais e dízimas.",
    ("7ano-l02-cap-06", "ramo-2"): "Com denominadores diferentes, reduza antes ao mesmo denominador usando o MMC.",
    ("7ano-l02-cap-06", "ramo-3"): "Modela saldos, receitas e medidas somando ou subtraindo racionais com atenção ao sinal.",

    ("7ano-l02-cap-07", "ramo-1"): "Multiplique em linha ($\\frac{a}{b}\\cdot\\frac{c}{d}=\\frac{a\\cdot c}{b\\cdot d}$); simplificar cruzado antes evita contas grandes.",
    ("7ano-l02-cap-07", "ramo-2"): "Repita a primeira fração e multiplique pelo inverso da segunda: $\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\cdot\\frac{d}{c}$.",
    ("7ano-l02-cap-07", "ramo-3"): "Resolve partilhas, escalas e rendimentos usando multiplicação e divisão de racionais.",

    ("7ano-l02-cap-08", "ramo-1"): "Calcular $\\frac{a}{b}$ de $T$ equivale a $\\frac{a}{b}\\cdot T$: divida por $b$ e multiplique por $a$.",
    ("7ano-l02-cap-08", "ramo-2"): "Distribui o expoente para cima e para baixo: $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$.",
    ("7ano-l02-cap-08", "ramo-3"): "Expoente negativo inverte a base: $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$ ($a, b \\neq 0$).",

    ("7ano-l02-cap-09", "ramo-1"): "Compacta números extremos no formato $a \\cdot 10^n$, com $1 \\le |a| < 10$ e $n \\in \\mathbb{Z}$.",
    ("7ano-l02-cap-09", "ramo-2"): "Extrai a raiz em cima e embaixo: $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($a \\ge 0,\\, b > 0$).",
    ("7ano-l02-cap-09", "ramo-3"): "Resolve expressões mistas com frações, decimais, potências e raízes respeitando prioridades.",

    ("7ano-l02-geo-cap-02", "ramo-1"): "Desliza toda a figura na mesma direção e distância, preservando lados e ângulos.",
    ("7ano-l02-geo-cap-02", "ramo-2"): "Gira a figura por um ângulo $\\alpha$ em torno de um centro fixo, sem deformar suas medidas.",
    ("7ano-l02-geo-cap-02", "ramo-3"): "Espelha cada ponto $P$ em $P'$ mantendo a mesma distância perpendicular até o eixo.",
    ("7ano-l02-geo-cap-02", "ramo-4"): "Combina translações, rotações e reflexões na construção de frisos, mandalas e mosaicos.",

    ("7ano-l03-cap-10", "ramo-1"): "Alinhe vírgula sob vírgula, complete zeros se precisar e some normalmente cada coluna.",
    ("7ano-l03-cap-10", "ramo-2"): "Alinhe as vírgulas, iguale as casas com zeros e subtraia preservando a posição da vírgula.",
    ("7ano-l03-cap-10", "ramo-3"): "Aplica adição e subtração decimal em compras, troco, medições e variações de saldo.",
    ("7ano-l03-cap-10", "ramo-4"): "Multiplique como inteiros e, ao final, some a quantidade de casas decimais dos fatores.",
    ("7ano-l03-cap-10", "ramo-5"): "Iguale as casas decimais do dividendo e do divisor, elimine as vírgulas e divida normalmente.",
    ("7ano-l03-cap-10", "ramo-6"): "Resolve situações de preço unitário, consumo e repartição usando $\\times$ e $\\div$ decimal.",

    ("7ano-l03-cap-11", "ramo-1"): "Organiza os dados do enunciado e escolhe a operação decimal adequada a cada etapa.",
    ("7ano-l03-cap-11", "ramo-2"): "Resolve expressões decimais na ordem: parênteses, potências, $\\times\\,\\div$ e $+\\,-$.",
    ("7ano-l03-cap-11", "ramo-3"): "Integra leitura, ordenação e as quatro operações com números na forma decimal.",
    ("7ano-l03-cap-11", "ramo-4"): "Troca palavras por letras (variáveis) para generalizar relações e valores desconhecidos.",
    ("7ano-l03-cap-11", "ramo-5"): "O sinal $=$ funciona como balança: toda operação feita de um lado repete-se do outro.",

    ("7ano-l03-geo-cap-03", "ramo-1"): "Mede a abertura entre semirretas em graus: agudo ($< 90^\\circ$), reto ($90^\\circ$), obtuso ou raso ($180^\\circ$).",
    ("7ano-l03-geo-cap-03", "ramo-2"): "Semirreta que parte do vértice e divide o ângulo em duas partes congruentes ($\\frac{\\alpha}{2}$).",
    ("7ano-l03-geo-cap-03", "ramo-3"): "Copia a abertura exata de um ângulo usando apenas arcos de compasso e régua sem escala.",
    ("7ano-l03-geo-cap-03", "ramo-4"): "Adjacentes dividem um lado sem sobrepor; opostos pelo vértice são sempre congruentes.",

    ("7ano-l04-cap-12", "ramo-1"): "Só se somam ou subtraem termos semelhantes (mesma parte literal), operando seus coeficientes.",
    ("7ano-l04-cap-12", "ramo-2"): "Equação é uma igualdade com incógnita satisfeita apenas por valores específicos (raízes).",
    ("7ano-l04-cap-12", "ramo-3"): "Escreve perímetro, área e volume de figuras com medidas variáveis em linguagem algébrica.",
    ("7ano-l04-cap-12", "ramo-4"): "Isola $x$ em $ax + b = 0$ usando operações inversas para preservar o equilíbrio da igualdade.",
    ("7ano-l04-cap-12", "ramo-5"): "Iguala os denominadores pelo MMC e elimina as frações antes de isolar a incógnita.",
    ("7ano-l04-cap-12", "ramo-6"): "Modela o problema em equação, calcula a raiz e valida se ela faz sentido no contexto.",

    ("7ano-l04-cap-13", "ramo-1"): "A equação $ax + by = c$ admite infinitos pares ordenados $(x, y)$ como solução.",
    ("7ano-l04-cap-13", "ramo-2"): "Determina o par $(x, y)$ comum às duas equações pelos métodos da substituição ou adição.",
    ("7ano-l04-cap-13", "ramo-3"): "Traduz duas condições em um sistema e interpreta o par encontrado na situação real.",
    ("7ano-l04-cap-13", "ramo-4"): "Usa $<, >, \\le, \\ge$; multiplicar ou dividir por número negativo inverte o sinal.",
    ("7ano-l04-cap-13", "ramo-5"): "Encontra o conjunto de valores (intervalo) que torna a desigualdade verdadeira na reta.",
    ("7ano-l04-cap-13", "ramo-6"): "Converte “no máximo” ($\\le$), “no mínimo” ($\\ge$), “menor” ($<$) e “maior” ($>$) em inequações.",

    ("7ano-l04-geo-cap-04", "ramo-1"): "Complementares somam $90^\\circ$ ($\\alpha + \\beta = 90^\\circ$); suplementares somam $180^\\circ$.",
    ("7ano-l04-geo-cap-04", "ramo-2"): "Em $r \\parallel s$ com transversal: correspondentes e alternos são iguais; colaterais somam $180^\\circ$.",
    ("7ano-l04-geo-cap-04", "ramo-3"): "Combina OPV, suplementares e paralelas para montar equações e descobrir ângulos.",
    ("7ano-l04-geo-cap-04", "ramo-4"): "No sistema sexagesimal (base $60$), valem as trocas $1^\\circ = 60'$ e $1' = 60''$.",

    ("7ano-l05-cap-14", "ramo-1"): "Compara duas quantidades por quociente: $\\frac{a}{b}$ ($b \\neq 0$), escrita na forma irredutível.",
    ("7ano-l05-cap-14", "ramo-2"): "Na mesma espécie (como em escalas), ambas as medidas devem estar na mesma unidade.",
    ("7ano-l05-cap-14", "ramo-3"): "Cria grandezas compostas, como velocidade média ($\\frac{\\text{km}}{\\text{h}}$) e densidade.",
    ("7ano-l05-cap-14", "ramo-4"): "Representa a razão de denominador $100$: $p\\% = \\frac{p}{100}$.",
    ("7ano-l05-cap-14", "ramo-5"): "Calcula $p\\%$ de um total multiplicando por $\\frac{p}{100}$ ou pelo fator decimal equivalente.",
    ("7ano-l05-cap-14", "ramo-6"): "Integra razão, escala e porcentagem na resolução de problemas do cotidiano.",

    ("7ano-l05-cap-15", "ramo-1"): "Igualdade entre duas razões equivalentes: $\\frac{a}{b} = \\frac{c}{d} \\iff a\\cdot d = b\\cdot c$.",
    ("7ano-l05-cap-15", "ramo-2"): "Somar ou subtrair o denominador ao numerador nos dois lados preserva a proporção.",
    ("7ano-l05-cap-15", "ramo-3"): "A soma dos antecedentes está para a soma dos consequentes na mesma razão constante $k$.",
    ("7ano-l05-cap-15", "ramo-4"): "Retângulos semelhantes preservam a razão $\\frac{\\text{base}}{\\text{altura}}$ (mesma forma).",
    ("7ano-l05-cap-15", "ramo-5"): "Crescem na mesma razão: $\\frac{a}{b} = k$ (constante de proporcionalidade direta).",
    ("7ano-l05-cap-15", "ramo-6"): "Variam ao contrário mantendo o produto constante: $a \\cdot b = k$.",

    ("7ano-l05-cap-16", "ramo-1"): "Grandezas no mesmo sentido (↑↑): dobrando uma medida, a outra também dobra.",
    ("7ano-l05-cap-16", "ramo-2"): "Grandezas em sentidos opostos (↑↓): dobrando uma medida, a outra cai pela metade.",
    ("7ano-l05-cap-16", "ramo-3"): "Analisa primeiro se a relação é direta ou inversa antes de armar a proporção.",
    ("7ano-l05-cap-16", "ramo-4"): "Descobre o quarto termo: multiplica cruzado na direta e reto (em linha) na inversa.",
    ("7ano-l05-cap-16", "ramo-5"): "Compara cada grandeza à incógnita separadamente e inverte apenas as razões inversas.",
    ("7ano-l05-cap-16", "ramo-6"): "Aplica proporções e regras de três em cenários de produtividade, tempo e consumo.",

    ("7ano-l05-cap-17", "ramo-1"): "Incidem sempre sobre o capital inicial $C$: $J = C\\cdot i\\cdot t$ e $M = C + J$.",
    ("7ano-l05-cap-17", "ramo-2"): "Juros sobre juros: o montante cresce exponencialmente segundo $M = C(1 + i)^t$.",
    ("7ano-l05-cap-17", "ramo-3"): "Use fatores $(1 + i)$ e $(1 - i)$; descontos ou aumentos sucessivos nunca se somam direto.",

    ("7ano-l05-cap-18", "ramo-1"): "Perímetro é o contorno ($P = 2b + 2h$); área mede a região interna ($A = b\\cdot h$).",
    ("7ano-l05-cap-18", "ramo-2"): "Paralelogramo vale $A = b\\cdot h$; trapézio é a média das bases vezes a altura: $A = \\frac{(B + b)\\cdot h}{2}$.",
    ("7ano-l05-cap-18", "ramo-3"): "Triângulo vale metade do paralelogramo ($A = \\frac{b\\cdot h}{2}$) e losango metade das diagonais ($A = \\frac{D\\cdot d}{2}$).",

    ("7ano-l05-geo-cap-05", "ramo-1"): "Opera graus, minutos e segundos por coluna; a cada $60$ sobem $1'$ ou $1^\\circ$.",
    ("7ano-l05-geo-cap-05", "ramo-2"): "Na multiplicação e divisão, converta cada sobra de unidade multiplicando por $60$.",

    ("7ano-l05-geo-cap-06", "ramo-1"): "Classifica pelos lados (equilátero, isósceles ou escaleno) e pelos ângulos (acutângulo, retângulo ou obtusângulo).",
    ("7ano-l05-geo-cap-06", "ramo-2"): "Converte tempo na base $60$: $1\\,\\text{h} = 60\\,\\text{min} = 3\\,600\\,\\text{s}$.",
    ("7ano-l05-geo-cap-06", "ramo-3"): "Internos somam $180^\\circ$ e cada lado é sempre menor que a soma dos outros dois.",

    ("7ano-l06-cap-18", "ramo-1"): "Mede a ocupação no espaço 3D multiplicando as três dimensões: $V = c \\cdot l \\cdot h$.",
    ("7ano-l06-cap-18", "ramo-2"): "Antes de calcular o volume, converta todas as arestas para a mesma unidade linear.",
    ("7ano-l06-cap-18", "ramo-3"): "Relação essencial com litros: $1\\,\\text{dm}^3 = 1\\,\\text{L}$, $1\\,\\text{cm}^3 = 1\\,\\text{mL}$ e $1\\,\\text{m}^3 = 1\\,000\\,\\text{L}$.",

    ("7ano-l06-cap-19", "ramo-1"): "Chances entre $0$ (impossível) e $1$ (certo): $P(E) = \\frac{n(E)}{n(\\Omega)}$.",
    ("7ano-l06-cap-19", "ramo-2"): "Compara a probabilidade teórica com a frequência relativa obtida em repetições.",
    ("7ano-l06-cap-19", "ramo-3"): "Calcula probabilidades em moedas, dados e urnas em fração, decimal ou porcentagem.",
    ("7ano-l06-cap-19", "ramo-4"): "População é o universo estudado; amostra é o subconjunto representativo analisado.",
    ("7ano-l06-cap-19", "ramo-5"): "Cada setor traduz uma fração proporcional do círculo completo: $100\\% = 360^\\circ$.",
    ("7ano-l06-cap-19", "ramo-6"): "Conduz coleta, organização tabular e interpretação crítica de dados estatísticos.",

    ("7ano-l06-cap-20", "ramo-1"): "Compara categorias distintas com clareza usando barras de comprimento proporcional.",
    ("7ano-l06-cap-20", "ramo-2"): "Evidencia tendências, altas e quedas de uma grandeza ao longo do tempo.",
    ("7ano-l06-cap-20", "ramo-3"): "Seleciona o gráfico ideal para cada dado e identifica escalas enganosas.",
    ("7ano-l06-cap-20", "ramo-4"): "Média simples divide a soma pelo total; ponderada multiplica cada dado pelo seu peso.",
    ("7ano-l06-cap-20", "ramo-5"): "Com os dados ordenados, mediana ocupa o centro e moda é o valor de maior frequência.",
    ("7ano-l06-cap-20", "ramo-6"): "Avalia a dispersão total pela diferença entre os extremos: $x_{\\max} - x_{\\min}$.",

    ("7ano-l06-geo-cap-07", "ramo-1"): "A soma dos ângulos internos depende do número de lados: $S_i = (n - 2)\\cdot 180^\\circ$.",
    ("7ano-l06-geo-cap-07", "ramo-2"): "Externos somam sempre $360^\\circ$; no polígono regular, todos os lados e ângulos são iguais.",
    ("7ano-l06-geo-cap-07", "ramo-3"): "Paralelogramos possuem dois pares de lados paralelos e ângulos opostos congruentes.",
    ("7ano-l06-geo-cap-07", "ramo-4"): "Retângulo ($4$ ângulos de $90^\\circ$), losango ($4$ lados iguais) e quadrado (ambos).",
    ("7ano-l06-geo-cap-07", "ramo-5"): "A razão contorno/diâmetro vale sempre $\\pi \\approx 3{,}14$, resultando em $C = 2\\pi r$.",
    ("7ano-l06-geo-cap-07", "ramo-6"): "Traça arcos e circunferências com compasso de raio fixo em construções geométricas.",

    # =========================================================================
    # 8º ANO — 89 ramos
    # =========================================================================
    ("8ano-l01-cap-01", "ramo-1"): "Conceitos primitivos da Geometria: ponto (posição), reta (infinita) e plano (superfície).",
    ("8ano-l01-cap-01", "ramo-2"): "No mesmo plano: paralelas ($r \\cap s = \\emptyset$), concorrentes ($1$ ponto) ou coincidentes.",
    ("8ano-l01-cap-01", "ramo-3"): "Reta perpendicular ao segmento pelo ponto médio: todo ponto dela cumpre $PA = PB$.",
    ("8ano-l01-cap-01", "ramo-4"): "Semirreta que divide o ângulo exatamente em dois ângulos iguais de medida $\\frac{\\alpha}{2}$.",

    ("8ano-l01-cap-02", "ramo-1"): "Todo número da forma $\\frac{a}{b}$ ($a \\in \\mathbb{Z},\\, b \\in \\mathbb{Z}^*$): inteiros, decimais exatos e dízimas.",
    ("8ano-l01-cap-02", "ramo-2"): "Desloca a vírgula multiplicando por potências de $10$ e subtrai para cancelar o período.",
    ("8ano-l01-cap-02", "ramo-3"): "Módulo $|x|$ é a distância ao zero ($\\ge 0$); opostos são simétricos na reta.",
    ("8ano-l01-cap-02", "ramo-4"): "Descobre a lei de formação que liga cada posição $n$ ao termo correspondente da sequência.",

    ("8ano-l01-cap-03", "ramo-1"): "Número irracional $\\pi \\approx 3{,}14159\\dots$ relaciona contorno e diâmetro: $C = 2\\pi r$.",
    ("8ano-l01-cap-03", "ramo-2"): "Quadrados perfeitos têm raiz em $\\mathbb{Q}$; os demais geram decimais infinitos sem período.",
    ("8ano-l01-cap-03", "ramo-3"): "Estima raízes não exatas enquadrando o radicando entre dois quadrados perfeitos vizinhos.",
    ("8ano-l01-cap-03", "ramo-4"): "No triângulo retângulo, a hipotenusa e os catetos obedecem a $a^2 = b^2 + c^2$.",

    ("8ano-l01-cap-04", "ramo-1"): "Os reais ($\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$) unem racionais e irracionais, mantendo as propriedades comutativa, associativa e distributiva.",
    ("8ano-l01-cap-04", "ramo-2"): "Expoente negativo inverte: $a^{-n} = \\frac{1}{a^n}$; fracionário vira raiz: $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$.",
    ("8ano-l01-cap-04", "ramo-3"): "Opera escalas micro ou macro usando $a \\cdot 10^n$ ($1 \\le |a| < 10$) e leis de potência.",

    ("8ano-l02-cap-05", "ramo-1"): "Modela áreas de retângulos, triângulos, trapézios e losangos com dimensões algébricas.",
    ("8ano-l02-cap-05", "ramo-2"): "Calcula volumes 3D em função de variáveis e converte para litros ($1\\,\\text{dm}^3 = 1\\,\\text{L}$).",

    ("8ano-l02-cap-06", "ramo-1"): "Soma apenas os coeficientes dos termos semelhantes (idêntica parte literal e expoentes).",
    ("8ano-l02-cap-06", "ramo-2"): "Inverte o sinal de todo o segundo polinômio e, depois, reduz os termos semelhantes.",
    ("8ano-l02-cap-06", "ramo-3"): "Distribui o monômio a cada termo do polinômio somando os expoentes de mesma base.",
    ("8ano-l02-cap-06", "ramo-4"): "Multiplica cada termo do primeiro por todos do segundo e agrupa os termos semelhantes.",
    ("8ano-l02-cap-06", "ramo-5"): "Divide cada termo pelo monômio subtraindo os expoentes das bases iguais.",
    ("8ano-l02-cap-06", "ramo-6"): "Aplica o método da chave até o resto ter grau menor que o polinômio divisor.",

    ("8ano-l03-cap-07", "ramo-1"): "Divide $360^\\circ$ por $n$ e usa régua e compasso para inscrever polígonos regulares.",
    ("8ano-l03-cap-07", "ramo-2"): "Opera ângulos e tempo na base $60$: $1^\\circ = 60' = 3\\,600''$ e $1\\,\\text{h} = 60\\,\\text{min}$.",
    ("8ano-l03-cap-07", "ramo-3"): "Retas concorrentes formam pares adjacentes de $180^\\circ$ e OPV sempre congruentes.",
    ("8ano-l03-cap-07", "ramo-4"): "Em $r \\parallel s$: correspondentes e alternos são iguais; colaterais somam $180^\\circ$.",

    ("8ano-l03-cap-08", "ramo-1"): "Internos somam $180^\\circ$ e cada ângulo externo iguala a soma dos dois internos não adjacentes.",
    ("8ano-l03-cap-08", "ramo-2"): "Constrói triângulos com compasso verificando quando lados ou ângulos determinam peça única.",
    ("8ano-l03-cap-08", "ramo-3"): "Condição de existência: cada lado deve ser menor que a soma dos outros dois ($a < b + c$).",

    ("8ano-l04-cap-09", "ramo-1"): "Uma única variável sintetiza leis válidas para infinitos valores numéricos.",
    ("8ano-l04-cap-09", "ramo-2"): "Extrai regularidades de tabelas e figuras para deduzir a expressão geral em $n$.",
    ("8ano-l04-cap-09", "ramo-3"): "Emprega álgebra para justificar propriedades gerais entre grandezas e medidas.",

    ("8ano-l04-cap-10", "ramo-1"): "Número total de diagonais de um polígono convexo de $n$ lados: $d = \\frac{n(n - 3)}{2}$.",
    ("8ano-l04-cap-10", "ramo-2"): "Soma interna $S_i = (n - 2)\\cdot 180^\\circ$ e soma externa constante $S_e = 360^\\circ$.",
    ("8ano-l04-cap-10", "ramo-3"): "Nos regulares, cada ângulo vale $a_i = \\frac{S_i}{n}$ e $a_e = \\frac{360^\\circ}{n}$ ($a_i + a_e = 180^\\circ$).",

    ("8ano-l04-cap-11", "ramo-1"): "Avalia expressões algébricas substituindo valores e simplificando operações com rigor.",
    ("8ano-l04-cap-11", "ramo-2"): "Quadrado do 1º + $2$ vezes o 1º pelo 2º + quadrado do 2º: $(a + b)^2 = a^2 + 2ab + b^2$.",
    ("8ano-l04-cap-11", "ramo-3"): "Quadrado do 1º − $2$ vezes o 1º pelo 2º + quadrado do 2º: $(a - b)^2 = a^2 - 2ab + b^2$.",
    ("8ano-l04-cap-11", "ramo-4"): "Elimina os termos do meio deixando apenas a diferença de quadrados: $(a + b)(a - b) = a^2 - b^2$.",
    ("8ano-l04-cap-11", "ramo-5"): "Soma e produto rápidos: $(x + a)(x + b) = x^2 + (a + b)x + ab$.",

    ("8ano-l05-cap-12", "ramo-1"): "Coloca o fator comum em evidência ou agrupa em pares até revelar um fator repetido.",
    ("8ano-l05-cap-12", "ramo-2"): "Reescreve a diferença de quadrados como produto: $a^2 - b^2 = (a + b)(a - b)$.",
    ("8ano-l05-cap-12", "ramo-3"): "Confere se o termo central vale $\\pm 2ab$ para fatorar como $(a \\pm b)^2$.",
    ("8ano-l05-cap-12", "ramo-4"): "Acha $p$ e $q$ com soma $b$ e produto $c$: $x^2 + bx + c = (x + p)(x + q)$.",
    ("8ano-l05-cap-12", "ramo-5"): "Usa a lei do produto nulo: $A\\cdot B = 0 \\iff A = 0$ ou $B = 0$.",
    ("8ano-l05-cap-12", "ramo-6"): "Combina fator comum com diferença de quadrados ou trinômio até a forma irredutível.",

    ("8ano-l05-cap-13", "ramo-1"): "Fatora antes de cancelar — nunca corte parcelas somadas — e exige denominador $\\neq 0$.",
    ("8ano-l05-cap-13", "ramo-2"): "Reduz os denominadores ao MMC dos polinômios para poder somar ou subtrair.",
    ("8ano-l05-cap-13", "ramo-3"): "Multiplica fatorando para simplificar; na divisão, multiplica pelo inverso da segunda.",

    ("8ano-l05-cap-14", "ramo-1"): "Figura plana de $4$ lados, $2$ diagonais e soma interna fixa de $360^\\circ$.",
    ("8ano-l05-cap-14", "ramo-2"): "Lados e ângulos opostos congruentes; diagonais se interceptam no ponto médio.",
    ("8ano-l05-cap-14", "ramo-3"): "Retângulo (diagonais iguais), losango (perpendiculares) e quadrado (reúne tudo).",
    ("8ano-l05-cap-14", "ramo-4"): "Possui exatamente um par de lados paralelos (bases maior $B$ e menor $b$).",

    ("8ano-l06-cap-15", "ramo-1"): "Fixa restrições (denominador $\\neq 0$), aplica o MMC, resolve e descarta raízes proibidas.",
    ("8ano-l06-cap-15", "ramo-2"): "Traduz problemas de taxas, tempo e divisão em equações com incógnita no denominador.",

    ("8ano-l06-cap-16", "ramo-1"): "A equação $ax + by = c$ representa geometricamente uma reta com infinitas soluções $(x, y)$.",
    ("8ano-l06-cap-16", "ramo-2"): "Isola uma variável em uma equação e substitui na outra para encontrar o par comum.",
    ("8ano-l06-cap-16", "ramo-3"): "Modela duas grandezas desconhecidas em duas equações e valida o par no enunciado.",
    ("8ano-l06-cap-16", "ramo-4"): "Associa cada equação linear a uma reta plotada no plano cartesiano.",
    ("8ano-l06-cap-16", "ramo-5"): "A solução é o ponto de cruzamento das retas (paralelas ⇒ sem solução).",
    ("8ano-l06-cap-16", "ramo-6"): "Combina restrições, MMC ou troca de variável para resolver sistemas fracionários.",

    ("8ano-l07-cap-17", "ramo-1"): "Reflexão, translação e rotação preservam forma e medidas exatas (isometrias).",
    ("8ano-l07-cap-17", "ramo-2"): "Os casos LLL, LAL, ALA e LAA$_o$ garantem congruência total entre dois triângulos.",
    ("8ano-l07-cap-17", "ramo-3"): "No isósceles, ângulos da base são iguais e altura, mediana e bissetriz coincidem.",

    ("8ano-l07-cap-18", "ramo-1"): "Baricentro ($G$, medianas) equilibra a figura; incentro ($I$, bissetrizes) é o centro inscrito.",
    ("8ano-l07-cap-18", "ramo-2"): "Circuncentro ($O$, mediatrizes) é o centro circunscrito; ortocentro ($H$) cruza as alturas.",
    ("8ano-l07-cap-18", "ramo-3"): "Executa construções rigorosas de perpendiculares, mediatrizes e bissetrizes com compasso.",
    ("8ano-l07-cap-18", "ramo-4"): "Integra ângulos, cevianas, congruência e pontos notáveis em problemas completos.",

    ("8ano-l07-cap-19", "ramo-1"): "Distingue população, amostra e tipos de variáveis na organização de pesquisas.",
    ("8ano-l07-cap-19", "ramo-2"): "Converte frequência absoluta em relativa ($\\%$) e ângulo de setor ($360^\\circ$).",
    ("8ano-l07-cap-19", "ramo-3"): "Compara média aritmética simples e ponderada conforme o peso de cada dado.",
    ("8ano-l07-cap-19", "ramo-4"): "Calcula a média ponderada pela soma de $x_i \\cdot f_i$ dividida pelo total de dados.",
    ("8ano-l07-cap-19", "ramo-5"): "Com os dados ordenados, a mediana está no centro e a moda é o valor mais frequente.",
    ("8ano-l07-cap-19", "ramo-6"): "Interpreta tabelas e medidas resumo para tirar conclusões consistentes.",

    ("8ano-l08-cap-20", "ramo-1"): "Atenção ao sinal: multiplicar ou dividir por número negativo inverte $<, >, \\le, \\ge$.",
    ("8ano-l08-cap-20", "ramo-2"): "Traduz limites (“ao menos”, “no máximo”) em inequações resolvidas na reta real.",
    ("8ano-l08-cap-20", "ramo-3"): "Resolve cada inequação à parte e toma a interseção ($\\cap$) dos intervalos solução.",
    ("8ano-l08-cap-20", "ramo-4"): "Determina a faixa comum de valores que atende a duas condições simultâneas.",

    ("8ano-l08-cap-21", "ramo-1"): "Distância entre pontos no plano via Pitágoras: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.",
    ("8ano-l08-cap-21", "ramo-2"): "Identifica raio, diâmetro ($2r$), corda, arco, setor, coroa e segmento circular.",
    ("8ano-l08-cap-21", "ramo-3"): "Classifica a posição comparando a distância $d$ entre centros com $R + r$ e $|R - r|$.",
    ("8ano-l08-cap-21", "ramo-4"): "Teorema de Pitot: nos lados tangentes à circunferência, $AB + CD = BC + AD$.",
    ("8ano-l08-cap-21", "ramo-5"): "Ângulo inscrito e ângulo de segmento medem metade do ângulo central correspondente ($\\frac{\\alpha}{2}$).",
    ("8ano-l08-cap-21", "ramo-6"): "No quadrilátero inscrito em uma circunferência, ângulos opostos são suplementares ($180^\\circ$).",

    ("8ano-l09-cap-22", "ramo-1"): "Princípio Fundamental da Contagem: multiplique o número de opções de cada etapa independente.",
    ("8ano-l09-cap-22", "ramo-2"): "Mapeia o espaço amostral $\\Omega$ em árvore ou tabela e calcula $P(E) = \\frac{n(E)}{n(\\Omega)}$.",
    ("8ano-l09-cap-22", "ramo-3"): "Avalia representatividade e aleatoriedade para obter conclusões confiáveis sem viés.",
    ("8ano-l09-cap-22", "ramo-4"): "Combina raciocínio combinatório e probabilidade em sorteios, jogos e cenários reais.",

    # =========================================================================
    # 9º ANO — 89 ramos
    # =========================================================================
    ("9ano-l01-cap-01", "ramo-1"): "Compara grandezas por divisão ($\\frac{a}{b}$, $b \\neq 0$); na escala $\\frac{\\text{desenho}}{\\text{real}}$, iguale antes as unidades.",
    ("9ano-l01-cap-01", "ramo-2"): "Igualdade entre duas razões equivalentes: o produto dos extremos iguala o dos meios ($\\frac{a}{b} = \\frac{c}{d} \\iff a\\cdot d = b\\cdot c$).",
    ("9ano-l01-cap-01", "ramo-3"): "Acha a incógnita multiplicando cruzado na direta (↑↑) e em linha na inversa (↑↓).",
    ("9ano-l01-cap-01", "ramo-4"): "Razão sobre $100$ ($p\\% = \\frac{p}{100}$): aumento multiplica por $(1 + i)$ e desconto por $(1 - i)$.",
    ("9ano-l01-cap-01", "ramo-5"): "Proporção direta gera reta pela origem ($y = kx$); inversa gera hipérbole ($x\\cdot y = k$).",

    ("9ano-l02-cap-02", "ramo-1"): "Os reais ($\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$) unem racionais e irracionais e preenchem toda a reta numérica sem lacunas.",
    ("9ano-l02-cap-02", "ramo-2"): "Mesma base: $a^m\\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$ e $(a^m)^n = a^{m\\cdot n}$.",
    ("9ano-l02-cap-02", "ramo-3"): "Notação $a \\cdot 10^n$ ($1 \\le |a| < 10,\\, n \\in \\mathbb{Z}$) simplifica contas astronômicas e atômicas.",

    ("9ano-l02-cap-03", "ramo-1"): "Une radiciação e potenciação: $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$ ($a > 0$), com leis de produto e quociente.",
    ("9ano-l02-cap-03", "ramo-2"): "Fatora o radicando e extrai todo fator cuja potência iguala o índice da raiz.",
    ("9ano-l02-cap-03", "ramo-3"): "Soma ou subtrai apenas radicais semelhantes (mesmo índice e radicando após simplificar).",
    ("9ano-l02-cap-03", "ramo-4"): "Sob mesmo índice, reúne os radicandos para multiplicar, dividir ou elevar.",
    ("9ano-l02-cap-03", "ramo-5"): "Aplica simplificação, distributiva e produtos notáveis em expressões com radicais.",
    ("9ano-l02-cap-03", "ramo-6"): "Remove a raiz do denominador multiplicando cima e baixo por um fator equivalente (ex.: $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$).",

    ("9ano-l03-cap-04", "ramo-1"): "Segmentos proporcionais mantêm razão constante: $\\frac{AB}{CD} = \\frac{EF}{GH} = k$.",
    ("9ano-l03-cap-04", "ramo-2"): "Isometrias preservam exatamente forma, ângulos e medidas de comprimento.",
    ("9ano-l03-cap-04", "ramo-3"): "Semelhança mantém ângulos iguais e lados correspondentes proporcionais à razão $k$.",
    ("9ano-l03-cap-04", "ramo-4"): "Homotetia de razão $k$: perímetros multiplicam por $k$ e áreas por $k^2$.",

    ("9ano-l03-cap-05", "ramo-1"): "Casos AA, LAL e LLL confirmam semelhança e liberam a proporção entre lados homólogos.",
    ("9ano-l03-cap-05", "ramo-2"): "Uma paralela a um lado do triângulo recorta outro triângulo semelhante ao original.",

    ("9ano-l03-cap-06", "ramo-1"): "Feixe de paralelas ($r \\parallel s \\parallel t$) corta transversais em proporção: $\\frac{a}{b} = \\frac{c}{d}$.",
    ("9ano-l03-cap-06", "ramo-2"): "Usa ângulos em paralelas para calcular aberturas e justificar proporcionalidade.",

    ("9ano-l04-cap-07", "ramo-1"): "Expansão imediata: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ — nunca esqueça o termo $2ab$.",
    ("9ano-l04-cap-07", "ramo-2"): "O termo do meio se anula deixando apenas a diferença dos quadrados: $(a + b)(a - b) = a^2 - b^2$.",
    ("9ano-l04-cap-07", "ramo-3"): "Multiplica pelo conjugado $(\\sqrt{a} \\mp \\sqrt{b})$ para racionalizar somas ou diferenças no denominador.",
    ("9ano-l04-cap-07", "ramo-4"): "Expande potências cúbicas sem distributiva: $(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$.",
    ("9ano-l04-cap-07", "ramo-5"): "Soma os três quadrados e todos os duplos produtos: $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$.",

    ("9ano-l04-cap-08", "ramo-1"): "Evidencia o fator comum ou agrupa termos em pares para fazer surgir um fator repetido.",
    ("9ano-l04-cap-08", "ramo-2"): "Converte a diferença de quadrados em produto: $a^2 - b^2 = (a + b)(a - b)$.",
    ("9ano-l04-cap-08", "ramo-3"): "Reconhece dois quadrados e o termo central $\\pm 2ab$ para escrever $(a \\pm b)^2$.",
    ("9ano-l04-cap-08", "ramo-4"): "Acha soma $b$ e produto $c$ para fatorar $x^2 + bx + c = (x + p)(x + q)$.",
    ("9ano-l04-cap-08", "ramo-5"): "Soma e diferença de cubos: $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$.",

    ("9ano-l05-cap-09", "ramo-1"): "Equação $ax^2 + bx + c = 0$ ($a \\neq 0$); incompletas resolvem direto por fatoração ou raiz.",
    ("9ano-l05-cap-09", "ramo-2"): "Fórmula de Bhaskara: $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$, com $\\Delta = b^2 - 4ac$.",
    ("9ano-l05-cap-09", "ramo-3"): "A partir das raízes $x_1$ e $x_2$, recompõe o trinômio: $a(x - x_1)(x - x_2)$.",
    ("9ano-l05-cap-09", "ramo-4"): "O discriminante decide: $\\Delta > 0$ ($2$ reais), $\\Delta = 0$ ($1$ dupla), $\\Delta < 0$ ($0$ reais).",
    ("9ano-l05-cap-09", "ramo-5"): "Trata parâmetros como constantes para expressar $x$ em função das outras letras.",
    ("9ano-l05-cap-09", "ramo-6"): "Relações de Girard: soma $S = x_1 + x_2 = -\\frac{b}{a}$ e produto $P = x_1\\cdot x_2 = \\frac{c}{a}$.",

    ("9ano-l05-cap-10", "ramo-1"): "Impõe denominadores $\\neq 0$, usa MMC até cair no $2^\\circ$ grau e descarta raízes proibidas.",
    ("9ano-l05-cap-10", "ramo-2"): "Troca $y = x^2$ em $ax^4 + bx^2 + c = 0$ e retorna fazendo $x = \\pm\\sqrt{y}$ ($y \\ge 0$).",
    ("9ano-l05-cap-10", "ramo-3"): "Isola a raiz e eleva ao quadrado; verificar cada raiz na equação original é obrigatório.",
    ("9ano-l05-cap-10", "ramo-4"): "Substitui a equação do $1^\\circ$ grau na do $2^\\circ$ grau para achar os pares $(x, y)$ comuns.",
    ("9ano-l05-cap-10", "ramo-5"): "Traduz o contexto em equação e mantém apenas as raízes fisicamente válidas.",

    ("9ano-l05-cap-11", "ramo-1"): "Teorema de Pitágoras no triângulo retângulo: $a^2 = b^2 + c^2$.",
    ("9ano-l05-cap-11", "ramo-2"): "Relações métricas: $h^2 = m\\cdot n$, $a\\cdot h = b\\cdot c$, $b^2 = a\\cdot m$ e $c^2 = a\\cdot n$.",
    ("9ano-l05-cap-11", "ramo-3"): "Aplica em diagonal do quadrado ($l\\sqrt{2}$), altura do equilátero ($\\frac{l\\sqrt{3}}{2}$) e distâncias.",

    ("9ano-l05-cap-12", "ramo-1"): "Razão $\\tg\\alpha = \\frac{\\text{CO}}{\\text{CA}}$ depende só do ângulo agudo $\\alpha$, nunca do tamanho.",
    ("9ano-l05-cap-12", "ramo-2"): "No triângulo retângulo: $\\sen\\alpha = \\frac{\\text{CO}}{\\text{Hip}}$ e $\\cos\\alpha = \\frac{\\text{CA}}{\\text{Hip}}$.",
    ("9ano-l05-cap-12", "ramo-3"): "Usa a tabela trigonométrica para determinar lados ou ângulos desconhecidos.",
    ("9ano-l05-cap-12", "ramo-4"): "Ângulos notáveis ($30^\\circ, 45^\\circ, 60^\\circ$): valores exatos com $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$.",
    ("9ano-l05-cap-12", "ramo-5"): "Calcula alturas inacessíveis, rampas e sombras com ângulos de elevação e depressão.",

    ("9ano-l06-cap-13", "ramo-1"): "Relação em que cada $x$ do domínio se liga a um único $y = f(x)$ no contradomínio.",
    ("9ano-l06-cap-13", "ramo-2"): "Pares $(x, y)$ nos $4$ quadrantes sobre os eixos perpendiculares das abscissas e ordenadas.",
    ("9ano-l06-cap-13", "ramo-3"): "Em $f(x) = ax + b$: $a > 0$ cresce, $a < 0$ decresce e $b$ marca o corte no eixo $y$.",
    ("9ano-l06-cap-13", "ramo-4"): "Gráfico em reta: bastam dois pontos, como $(0, b)$ e a raiz $x = -\\frac{b}{a}$.",

    ("9ano-l06-cap-14", "ramo-1"): "Lei $f(x) = ax^2 + bx + c$ ($a \\neq 0$): forma parábola e corta o eixo $y$ em $(0, c)$.",
    ("9ano-l06-cap-14", "ramo-2"): "O sinal de $a$ define a abertura: se $a > 0$ abre para cima ($\\cup$, mínimo); se $a < 0$, para baixo ($\\cap$, máximo).",
    ("9ano-l06-cap-14", "ramo-3"): "Zeros onde $f(x) = 0$ (corta o eixo $x$); $\\Delta$ define $2$, $1$ ou nenhuma raiz real.",
    ("9ano-l06-cap-14", "ramo-4"): "Ponto de virada da parábola: $x_v = -\\frac{b}{2a}$ e $y_v = -\\frac{\\Delta}{4a}$.",
    ("9ano-l06-cap-14", "ramo-5"): "Usa $y_v$ para resolver otimização (lucro máximo, custo mínimo ou altura máxima).",
    ("9ano-l06-cap-14", "ramo-6"): "Integra concavidade, raízes, vértice e $(0, c)$ para esboçar e interpretar a parábola.",

    ("9ano-l07-cap-15", "ramo-1"): "Analisa onde a reta $ax + b$ é positiva ($+$) ou negativa ($-$) a partir da raiz $-\\frac{b}{a}$.",
    ("9ano-l07-cap-15", "ramo-2"): "Entre as raízes, sinal oposto ao de $a$; fora das raízes, mesmo sinal de $a$.",

    ("9ano-l07-cap-16", "ramo-1"): "Generaliza Pitágoras: $a^2 = b^2 + c^2 - 2bc\\cdot\\cos A$ (ideal com $2$ lados e o ângulo entre).",
    ("9ano-l07-cap-16", "ramo-2"): "Proporção geral: $\\frac{a}{\\sen A} = \\frac{b}{\\sen B} = \\frac{c}{\\sen C} = 2R$.",
    ("9ano-l07-cap-16", "ramo-3"): "Escolhe Lei dos Senos ou dos Cossenos conforme os dados conhecidos no triângulo.",

    ("9ano-l07-cap-17", "ramo-1"): "Organiza raio, diâmetro, corda, arco, setor circular, coroa e segmento circular.",
    ("9ano-l07-cap-17", "ramo-2"): "Relaciona lado e apótema de triângulo, quadrado e hexágono regulares inscritos ao raio $R$.",
    ("9ano-l07-cap-17", "ramo-3"): "Comprimento $C = 2\\pi r$ e área $A = \\pi r^2$; arcos e setores seguem proporção de $360^\\circ$.",
    ("9ano-l07-cap-17", "ramo-4"): "Ângulo inscrito vale $\\frac{\\alpha}{2}$ (metade do central); inscrito no semicírculo mede $90^\\circ$.",
    ("9ano-l07-cap-17", "ramo-5"): "Relações métricas entre cordas, secantes e tangentes traçadas de um ponto $P$.",
    ("9ano-l07-cap-17", "ramo-6"): "Potência do ponto $P$: o produto $PA\\cdot PB$ é constante para toda secante por $P$.",

    ("9ano-l08-cap-18", "ramo-1"): "Organiza dados brutos com frequência absoluta, relativa ($\\%$), acumulada e classes.",
    ("9ano-l08-cap-18", "ramo-2"): "Apresenta dados em colunas, linhas, histogramas ou setores ($100\\% = 360^\\circ$).",

    ("9ano-l08-cap-19", "ramo-1"): "Compara venda e custo para determinar lucro ou prejuízo absoluto e percentual.",
    ("9ano-l08-cap-19", "ramo-2"): "Juros constantes sobre o capital inicial: $J = C\\cdot i\\cdot t$ e $M = C(1 + i\\cdot t)$.",
    ("9ano-l08-cap-19", "ramo-3"): "Juros sobre juros (exponencial): $M = C(1 + i)^t$ e $J = M - C$.",

    ("9ano-l08-cap-20", "ramo-1"): "Média simples divide a soma por $n$; ponderada divide $\\sum x_i\\cdot p_i$ pela soma dos pesos.",
    ("9ano-l08-cap-20", "ramo-2"): "No rol ordenado, mediana fica no centro (imune a extremos) e moda mais se repete.",

    ("9ano-l08-cap-21", "ramo-1"): "Ordem importa: arranjo/permutação ($n!$); ordem não importa: combinação $C_{n,p}$.",
    ("9ano-l08-cap-21", "ramo-2"): "Probabilidade é favoráveis sobre possíveis ($P(E) = \\frac{n(E)}{n(\\Omega)}$); eventos independentes multiplicam: $P(A \\text{ e } B) = P(A)\\cdot P(B)$.",

    ("9ano-l09-cap-22", "ramo-1"): "Paralelogramo e retângulo valem $A = b\\cdot h$; quadrado vale $A = l^2$; losango vale $A = \\frac{D\\cdot d}{2}$.",
    ("9ano-l09-cap-22", "ramo-2"): "Média das duas bases multiplicada pela altura: $A = \\frac{(B + b)\\cdot h}{2}$.",
    ("9ano-l09-cap-22", "ramo-3"): "Área geral $A = \\frac{b\\cdot h}{2}$; no triângulo equilátero, $A = \\frac{l^2\\sqrt{3}}{4}$.",
    ("9ano-l09-cap-22", "ramo-4"): "Semiperímetro vezes apótema: $A = p\\cdot a$ (soma de $n$ triângulos congruentes).",
    ("9ano-l09-cap-22", "ramo-5"): "Círculo: $\\pi r^2$; coroa: $\\pi(R^2 - r^2)$; setor: fração $\\frac{\\alpha}{360^\\circ}$ da área total.",

    ("9ano-l09-cap-23", "ramo-1"): "Volume de prismas: $V = A_{\\text{base}}\\cdot h$ (cubo: $a^3$; bloco: $a\\cdot b\\cdot c$).",
    ("9ano-l09-cap-23", "ramo-2"): "Cilindro circular: $V = \\pi r^2 h$; conversão-chave: $1\\,\\text{dm}^3 = 1\\,\\text{L}$.",
    ("9ano-l09-cap-23", "ramo-3"): "Interpreta vistas ortogonais (frontal, superior e lateral) e perspectivas de sólidos 3D.",
}


def obter_essencia_html_e_texto(mapa_id: str, ramo_id: str) -> tuple[str, str]:
    raw = ESSENCIAS_LATEX.get((mapa_id, ramo_id), "")
    if not raw:
        return "", ""
    return tex_para_html_cmat(raw), tex_para_texto_plano(raw)
