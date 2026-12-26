# -*- coding: utf-8 -*-
"""Gera os 28 arquivos Kahoot! (.xlsx) dos Livros 1, 2 e 3 do 7º Ano (14 capítulos × 2 fases = 490 questões).
Padrão CMAT 2027: K1_Sala_10q + K2_Revisao_25q por capítulo, respeitando limites do Kahoot (120/75 chars).
"""
import math, random, zipfile, xml.sax.saxutils as sax
from fractions import Fraction
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
TEMPLATE_XLSX = ROOT / "kahoots" / "CMAT_8EF_L01_C01_K1_Sala_10q.xlsx"
OUT_DIR = ROOT / "kahoots"

def esc(s):
    return sax.escape(str(s))

def build_sheet_xml(title, rows):
    """Constrói xl/worksheets/sheet1.xml idêntico ao molde oficial Kahoot! da CMAT."""
    header_rows = [
        (1, [("B1", f"Quiz template — {title}")]),
        (2, [("B2", "Add questions, at least two answer alternatives, time limit and choose correct answers (at least one). Have fun creating your awesome quiz!")]),
        (3, [("B3", "Remember: questions have a limit of 120 characters and answers can have 75 characters max. Text will turn red in Excel or Google Docs if you exceed this limit. Several answers can be chosen as correct by separating them with a comma.")]),
        (4, [("B4", "CMAT — Central de Matemática • Prof. Pedro Ivo Brasil")]),
        (5, [("B5", "And remember, if you are not using Excel you need to export to .xlsx format before you upload to Kahoot!")]),
        (8, [
            ("A8", ""), ("B8", "Question - max 120 characters"),
            ("C8", "Answer 1 - max 75 characters"), ("D8", "Answer 2 - max 75 characters"),
            ("E8", "Answer 3 - max 75 characters"), ("F8", "Answer 4 - max 75 characters"),
            ("G8", "Time limit (sec) – 5, 10, 20, 30, 60, 90, 120, or 240 secs"),
            ("H8", "Correct answer(s) - choose at least one"),
        ]),
    ]
    out = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        '<cols><col min="1" max="1" width="6" customWidth="1"/><col min="2" max="2" width="54" customWidth="1"/><col min="3" max="6" width="24" customWidth="1"/><col min="7" max="8" width="16" customWidth="1"/></cols>',
        '<sheetData>'
    ]
    for rnum, cells in header_rows:
        out.append(f'<row r="{rnum}">')
        for ref, val in cells:
            out.append(f'<c r="{ref}" t="inlineStr"><is><t>{esc(val)}</t></is></c>')
        out.append('</row>')
    for idx, q in enumerate(rows, 1):
        rnum = 8 + idx
        enun, opcoes, correta_1_4, tempo = q
        assert len(enun) <= 120, f"Enunciado > 120 ({len(enun)}): {enun}"
        for o in opcoes:
            assert len(str(o)) <= 75, f"Opção > 75 ({len(str(o))}): {o}"
        out.append(f'<row r="{rnum}">')
        out.append(f'<c r="A{rnum}"><v>{idx}</v></c>')
        out.append(f'<c r="B{rnum}" t="inlineStr"><is><t>{esc(enun)}</t></is></c>')
        for ci, col in enumerate(["C", "D", "E", "F"]):
            out.append(f'<c r="{col}{rnum}" t="inlineStr"><is><t>{esc(opcoes[ci])}</t></is></c>')
        out.append(f'<c r="G{rnum}"><v>240</v></c>')  # tempo máximo Kahoot! (240 s)
        out.append(f'<c r="H{rnum}"><v>{correta_1_4}</v></c>')
        out.append('</row>')
    out.append('</sheetData></worksheet>')
    return "\n".join(out)

def write_kahoot_xlsx(filename, title, questions):
    dest = OUT_DIR / filename
    with zipfile.ZipFile(TEMPLATE_XLSX, "r") as zin, zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            if item.filename == "xl/worksheets/sheet1.xml":
                zout.writestr(item, build_sheet_xml(title, questions).encode("utf-8"))
            else:
                zout.writestr(item, zin.read(item.filename))

def make_q(rng, enun, correct, distractors, tempo=240):
    opts = [str(correct)] + [str(d) for d in distractors[:3]]
    # Ensure 4 unique options
    seen = []
    for o in opts:
        if o not in seen:
            seen.append(o)
    while len(seen) < 4:
        seen.append(f"{correct}*")
    rng.shuffle(seen)
    corr_idx = seen.index(str(correct)) + 1
    return (enun, seen, corr_idx, tempo)

def fmt_int(n):
    return f"+{n}" if n > 0 else (f"−{abs(n)}" if n < 0 else "0")

def fmt_frac(fr):
    if fr.denominator == 1:
        return str(fr.numerator)
    return f"−{abs(fr.numerator)}/{fr.denominator}" if fr.numerator < 0 else f"{fr.numerator}/{fr.denominator}"

def fmt_dec(val, casas=2):
    s = f"{val:.{casas}f}".rstrip("0").rstrip(".")
    return s.replace(".", ",").replace("-", "−")

def gerar_banco(cap_key, n_total, seed):
    rng = random.Random(seed)
    qs = []
    used = set()

    def add(enun, corr, dists, tempo=60):
        if enun in used:
            return False
        d_clean = []
        for d in dists:
            s = str(d)
            if s != str(corr) and s not in d_clean:
                d_clean.append(s)
        if len(d_clean) < 3:
            return False
        used.add(enun)
        qs.append(make_q(rng, enun, corr, d_clean[:3], tempo))
        return True

    # ---- L1 C01: Números inteiros ----
    if cap_key == "L01_C01":
        add("Qual número inteiro representa 15 metros abaixo do nível do mar?", "−15", ["+15", "0", "−51"], 60)
        add("Qual é o único número inteiro que não é positivo nem negativo?", "0", ["1", "−1", "2"], 60)
        add("Na reta numérica, qual número está mais à direita?", "−2", ["−9", "−15", "−7"], 60)
        while len(qs) < n_total:
            t = rng.choice(["oposto", "modulo", "ant", "suc", "cmp", "expr_mod"])
            a = rng.randint(-35, 35)
            if a == 0: a = -12
            if t == "oposto":
                add(f"Qual é o número oposto (simétrico) de {fmt_int(a)}?", fmt_int(-a), [fmt_int(a), "0", fmt_int(-a + 1)], 60)
            elif t == "modulo":
                add(f"Qual é o valor absoluto |{fmt_int(a)}|?", str(abs(a)), [fmt_int(-abs(a)), "0", str(abs(a) + 1)], 60)
            elif t == "ant":
                neg = rng.randint(-40, -2)
                add(f"Qual é o antecessor do número inteiro {fmt_int(neg)}?", fmt_int(neg - 1), [fmt_int(neg + 1), fmt_int(-neg), fmt_int(neg - 2)], 60)
            elif t == "suc":
                neg = rng.randint(-40, -2)
                add(f"Qual é o sucessor do número inteiro {fmt_int(neg)}?", fmt_int(neg + 1), [fmt_int(neg - 1), fmt_int(-neg), fmt_int(neg + 2)], 60)
            elif t == "cmp":
                x, y = rng.sample(range(-30, 5), 2)
                maior = max(x, y)
                add(f"Entre {fmt_int(x)} e {fmt_int(y)}, qual número é MAIOR?", fmt_int(maior), [fmt_int(min(x, y)), "São iguais", "0"], 60)
            else:
                x, y = rng.randint(-20, -2), rng.randint(-15, -2)
                res = abs(x) + abs(y)
                add(f"Calcule |{fmt_int(x)}| + |{fmt_int(y)}|:", str(res), [fmt_int(-res), str(abs(abs(x) - abs(y))), str(res + 2)], 90)

    # ---- L1 C02: Operações com inteiros (I) ----
    elif cap_key == "L01_C02":
        while len(qs) < n_total:
            t = rng.choice(["add", "sub", "mul", "mul3"])
            a = rng.choice([i for i in range(-18, 19) if i != 0])
            b = rng.choice([i for i in range(-18, 19) if i != 0])
            if t == "add":
                r = a + b
                add(f"Calcule ({fmt_int(a)}) + ({fmt_int(b)}):", fmt_int(r), [fmt_int(-r if r != 0 else 2), fmt_int(a - b), fmt_int(r + 2)], 90)
            elif t == "sub":
                r = a - b
                add(f"Calcule ({fmt_int(a)}) − ({fmt_int(b)}):", fmt_int(r), [fmt_int(a + b), fmt_int(-r if r != 0 else 3), fmt_int(r - 2)], 90)
            elif t == "mul":
                a, b = rng.choice([i for i in range(-12, 13) if i != 0]), rng.choice([i for i in range(-12, 13) if i != 0])
                r = a * b
                add(f"Calcule o produto ({fmt_int(a)}) · ({fmt_int(b)}):", fmt_int(r), [fmt_int(-r), fmt_int(a + b), fmt_int(r + a)], 90)
            else:
                a, b, c = rng.choice([-4,-3,-2,2,3]), rng.choice([-5,-3,-2,2,4]), rng.choice([-3,-2,-1,2])
                r = a * b * c
                add(f"Calcule ({fmt_int(a)}) · ({fmt_int(b)}) · ({fmt_int(c)}):", fmt_int(r), [fmt_int(-r), fmt_int(r + 4), fmt_int(a + b + c)], 120)

    # ---- L1 C03: Operações com inteiros (II) ----
    elif cap_key == "L01_C03":
        add("Qual raiz abaixo NÃO existe no conjunto dos números inteiros ℤ?", "√(−16)", ["−√16", "√0", "√81"], 60)
        add("Qual é a diferença entre (−5)² e −5²?", "+25 e −25", ["+25 e +25", "−25 e −25", "−10 e +10"], 60)
        while len(qs) < n_total:
            t = rng.choice(["div", "pot", "pot_sem", "raiz"])
            if t == "div":
                b = rng.choice([-12,-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9])
                q = rng.choice([-12,-11,-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9,11])
                a = b * q
                add(f"Calcule a divisão ({fmt_int(a)}) ÷ ({fmt_int(b)}):", fmt_int(q), [fmt_int(-q), fmt_int(q + 1), fmt_int(q - 1)], 90)
            elif t == "pot":
                base = rng.choice([-5,-4,-3,-2,-1,2,3,4])
                exp = rng.choice([0, 2, 3, 4]) if abs(base) <= 3 else rng.choice([0, 2, 3])
                r = base ** exp
                add(f"Quanto vale ({fmt_int(base)})^{exp}?", fmt_int(r), [fmt_int(-r if r != 0 else 1), fmt_int(base * exp), fmt_int(r + 2)], 90)
            elif t == "pot_sem":
                base = rng.choice([2, 3, 4, 5, 6, 7, 8, 9])
                exp = 2 if base > 4 else rng.choice([2, 3])
                r = -(base ** exp)
                add(f"Quanto vale −{base}^{exp} (sem parênteses)?", fmt_int(r), [fmt_int(-r), fmt_int(-base * exp), fmt_int(r - 2)], 90)
            else:
                k = rng.randint(2, 16)
                neg_out = rng.choice([True, False])
                if neg_out:
                    add(f"Qual é o valor de −√{k*k}?", fmt_int(-k), [fmt_int(k), "Não existe em ℤ", fmt_int(-k - 1)], 60)
                else:
                    add(f"Qual é o valor de √{k*k}?", str(k), [fmt_int(-k), str(k * 2), str(k + 1)], 60)

    # ---- L1 C04: Expressões, múltiplos e divisores ----
    elif cap_key == "L01_C04":
        add("Qual é o único número primo par?", "2", ["0", "4", "Não existe"], 60)
        add("Qual destes números NÃO é primo nem composto?", "1", ["2", "3", "9"], 60)
        primos = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
        compostos = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63]
        while len(qs) < n_total:
            t = rng.choice(["expr", "primo", "div_crit", "fat", "qtd_div"])
            if t == "expr":
                a, b, c = rng.randint(5, 25), rng.randint(2, 6), rng.choice([-5,-4,-3,-2,2,3,4])
                r = a - b * c
                add(f"Calcule a expressão {a} − {b} · ({fmt_int(c)}):", fmt_int(r), [fmt_int((a - b) * c), fmt_int(a + b * c), fmt_int(r + 2)], 120)
            elif t == "primo":
                p = rng.choice(primos)
                cs = rng.sample(compostos, 3)
                add("Qual dos números abaixo é PRIMO?", str(p), [str(x) for x in cs], 60)
            elif t == "div_crit":
                k = rng.randint(4, 25)
                n = k * 6
                add(f"O número {n} é divisível simultaneamente por 2 e por 3. Logo, é divisível por:", "6", ["5", "7", "11"], 60)
            elif t == "fat":
                cand = [(12,"2² · 3"),(18,"2 · 3²"),(20,"2² · 5"),(24,"2³ · 3"),(28,"2² · 7"),(30,"2 · 3 · 5"),(36,"2² · 3²"),(40,"2³ · 5"),(45,"3² · 5"),(48,"2⁴ · 3"),(50,"2 · 5²"),(54,"2 · 3³"),(60,"2² · 3 · 5"),(72,"2³ · 3²"),(75,"3 · 5²"),(80,"2⁴ · 5"),(90,"2 · 3² · 5"),(100,"2² · 5²")]
                num, fstr = rng.choice(cand)
                outros = [x[1] for x in rng.sample([c for c in cand if c[0] != num], 3)]
                add(f"Qual é a decomposição em fatores primos de {num}?", fstr, outros, 90)
            else:
                n = rng.choice([12, 16, 18, 20, 24, 28, 30, 36, 40, 48])
                cnt = sum(1 for i in range(1, n + 1) if n % i == 0)
                add(f"Quantos divisores naturais positivos possui o número {n}?", str(cnt), [str(cnt - 2), str(cnt + 2), str(cnt + 1)], 90)

    # ---- L1 C05: MMC e MDC ----
    elif cap_key == "L01_C05":
        add("Dois números cujo MDC é igual a 1 são chamados de:", "Primos entre si", ["Quadrados perfeitos", "Múltiplos comuns", "Números pares"], 60)
        add("Problemas de encontros periódicos ('juntos novamente') são resolvidos com:", "MMC", ["MDC", "Raiz quadrada", "Potenciação"], 60)
        add("Problemas de repartição máxima em kits iguais sem sobra são resolvidos com:", "MDC", ["MMC", "Notação científica", "Subtração"], 60)
        pares = [(6,8),(6,9),(8,12),(9,12),(10,15),(12,16),(12,18),(14,21),(15,20),(15,25),(16,24),(18,24),(18,30),(20,30),(24,36),(28,42),(30,45),(36,48),(40,60),(42,70)]
        while len(qs) < n_total:
            a, b = rng.choice(pares)
            g = math.gcd(a, b)
            m = (a * b) // g
            t = rng.choice(["mmc", "mdc", "prod", "prob_mmc", "prob_mdc"])
            if t == "mmc":
                add(f"Qual é o MMC({a}, {b})?", str(m), [str(g), str(a * b if a * b != m else m * 2), str(m + a)], 90)
            elif t == "mdc":
                add(f"Qual é o MDC({a}, {b})?", str(g), [str(m), str(g * 2), str(max(1, g // 2))], 90)
            elif t == "prod":
                add(f"Quanto vale o produto MMC({a}, {b}) · MDC({a}, {b})?", str(a * b), [str(m), str(g), str(a + b)], 90)
            elif t == "prob_mmc":
                add(f"Dois faróis piscam a cada {a} s e {b} s. Em quantos segundos piscam juntos novamente?", f"{m} s", [f"{g} s", f"{a + b} s", f"{m * 2} s"], 120)
            else:
                add(f"Queremos repartir {a} lápis e {b} canetas no maior nº de kits iguais. Quantos kits?", f"{g} kits", [f"{m} kits", f"{g * 2} kits", f"{max(1, g - 1)} kits"], 120)

    # ---- L1 G01: Geometria Cap 1 — Simetria e movimento ----
    elif cap_key == "L01_G01":
        add("Quantos eixos de simetria possui um quadrado?", "4 eixos", ["2 eixos", "1 eixo", "8 eixos"], 60)
        add("Quantos eixos de simetria possui um retângulo não quadrado?", "2 eixos", ["4 eixos", "1 eixo", "3 eixos"], 60)
        add("Quantos eixos de simetria possui um triângulo equilátero?", "3 eixos", ["1 eixo", "2 eixos", "6 eixos"], 60)
        add("Multiplicar as coordenadas de um polígono por k = 2 faz sua área ficar:", "4 vezes maior (k²)", ["2 vezes maior", "Igual", "8 vezes maior"], 90)
        add("Refletir no eixo x e depois no eixo y equivale à simetria em relação:", "À origem (0, 0)", ["Ao eixo x", "Ao eixo y", "À reta y = x"], 60)
        while len(qs) < n_total:
            x = rng.choice([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6])
            y = rng.choice([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6])
            t = rng.choice(["quad", "ox", "oy", "orig", "esc"])
            if t == "quad":
                q = "1º quadrante" if (x > 0 and y > 0) else ("2º quadrante" if (x < 0 and y > 0) else ("3º quadrante" if (x < 0 and y < 0) else "4º quadrante"))
                add(f"Em qual quadrante está localizado o ponto P({fmt_int(x)}, {fmt_int(y)})?", q, [o for o in ["1º quadrante","2º quadrante","3º quadrante","4º quadrante"] if o != q], 60)
            elif t == "ox":
                add(f"Qual é o simétrico de ({x}, {y}) em relação ao eixo x?", f"({x}, {-y})", [f"({-x}, {y})", f"({-x}, {-y})", f"({y}, {x})"], 60)
            elif t == "oy":
                add(f"Qual é o simétrico de ({x}, {y}) em relação ao eixo y?", f"({-x}, {y})", [f"({x}, {-y})", f"({-x}, {-y})", f"({y}, {x})"], 60)
            elif t == "orig":
                add(f"Qual é o simétrico de ({x}, {y}) em relação à origem (0, 0)?", f"({-x}, {-y})", [f"({x}, {-y})", f"({-x}, {y})", f"({x}, {y})"], 60)
            else:
                k = rng.choice([2, 3, -2])
                add(f"Multiplicando o vértice ({x}, {y}) pelo fator k = {k}, obtemos:", f"({x*k}, {y*k})", [f"({x+k}, {y+k})", f"({-x*k}, {y*k})", f"({x*k}, {-y*k})"], 90)

    # ---- L2 C06: Números racionais (I) ----
    elif cap_key == "L02_C06":
        add("Qual inclusão entre conjuntos numéricos é verdadeira?", "ℕ ⊂ ℤ ⊂ ℚ", ["ℚ ⊂ ℤ ⊂ ℕ", "ℤ ⊂ ℕ ⊂ ℚ", "ℕ ⊂ ℚ ⊂ ℤ"], 60)
        add("Qual fração irredutível equivale ao decimal −0,75?", "−3/4", ["−7/5", "−3/5", "−4/3"], 60)
        add("Qual fração irredutível equivale ao decimal 0,4?", "2/5", ["4/5", "1/4", "2/10"], 60)
        while len(qs) < n_total:
            d1, d2 = rng.choice([(2,3),(2,4),(2,5),(3,4),(3,6),(4,6),(4,8),(5,10),(3,5),(2,6)])
            n1 = rng.choice([-5,-3,-2,-1,1,2,3,5])
            n2 = rng.choice([-5,-3,-2,-1,1,2,3,5])
            f1, f2 = Fraction(n1, d1), Fraction(n2, d2)
            op = rng.choice(["+", "−"])
            res = f1 + f2 if op == "+" else f1 - f2
            d_err1 = Fraction(n1 + (n2 if op == "+" else -n2), d1 + d2)
            add(f"Calcule ({fmt_frac(f1)}) {op} ({fmt_frac(f2)}) na forma irredutível:", fmt_frac(res), [fmt_frac(d_err1), fmt_frac(-res if res != 0 else Fraction(1, d1)), fmt_frac(res + Fraction(1, d1))], 120)

    # ---- L2 C07: Números racionais (II) ----
    elif cap_key == "L02_C07":
        add("O produto de qualquer número racional não nulo pelo seu inverso é sempre:", "+1", ["0", "−1", "O próprio número"], 60)
        while len(qs) < n_total:
            t = rng.choice(["mul", "div", "inv"])
            n1, d1 = rng.choice([-5,-4,-3,-2,2,3,4,5]), rng.choice([3,4,5,6,8,9])
            n2, d2 = rng.choice([-5,-4,-3,-2,2,3,4,5]), rng.choice([2,3,4,5,6,8])
            f1, f2 = Fraction(n1, d1), Fraction(n2, d2)
            if t == "inv":
                inv = Fraction(f1.denominator, f1.numerator)
                add(f"Qual é o número inverso de {fmt_frac(f1)}?", fmt_frac(inv), [fmt_frac(-inv), fmt_frac(-f1), fmt_frac(f1)], 60)
            elif t == "mul":
                res = f1 * f2
                add(f"Calcule ({fmt_frac(f1)}) · ({fmt_frac(f2)}) na forma irredutível:", fmt_frac(res), [fmt_frac(-res), fmt_frac(f1 / f2), fmt_frac(res + Fraction(1, 2))], 120)
            else:
                res = f1 / f2
                add(f"Calcule ({fmt_frac(f1)}) ÷ ({fmt_frac(f2)}) na forma irredutível:", fmt_frac(res), [fmt_frac(f1 * f2), fmt_frac(-res), fmt_frac(f2 / f1)], 120)

    # ---- L2 C08: Números racionais (III) ----
    elif cap_key == "L02_C08":
        add("O que o expoente inteiro negativo faz com uma base fracionária não nula?", "Inverte a base", ["Torna a base negativa", "Multiplica por −1", "Zera a fração"], 60)
        add("Quanto vale 10⁻³ escrito na forma decimal?", "0,001", ["0,01", "−1000", "0,0001"], 60)
        while len(qs) < n_total:
            t = rng.choice(["fqtd", "pot", "potneg", "inv_fqtd"])
            if t == "fqtd":
                den = rng.choice([3, 4, 5, 6, 7, 8])
                num = rng.randint(1, den - 1)
                tot = den * rng.randint(4, 15)
                r = (tot // den) * num
                add(f"Quanto vale {num}/{den} de {tot}?", str(r), [str(tot - r), str(tot // den), str(r + den)], 90)
            elif t == "inv_fqtd":
                den = rng.choice([3, 4, 5, 6, 7])
                num = rng.randint(2, den - 1)
                unit = rng.randint(3, 12)
                parte, tot = num * unit, den * unit
                add(f"Se {num}/{den} de um valor equivalem a {parte}, qual é o valor total?", str(tot), [str(parte * num), str(unit * num), str(tot + unit)], 120)
            elif t == "pot":
                f = Fraction(rng.choice([-3,-2,-1,1,2,3]), rng.choice([2,3,4,5]))
                e = rng.choice([2, 3])
                r = f ** e
                add(f"Calcule ({fmt_frac(f)})^{e}:", fmt_frac(r), [fmt_frac(-r), fmt_frac(f * e), fmt_frac(Fraction(r.denominator, r.numerator))], 90)
            else:
                f = Fraction(rng.choice([2,3,4,5]), rng.choice([2,3,4,5]))
                if f == 1: f = Fraction(2, 5)
                e = rng.choice([-1, -2])
                r = f ** e
                add(f"Calcule ({fmt_frac(f)})^({e}):", fmt_frac(r), [fmt_frac(-r), fmt_frac(f ** abs(e)), fmt_frac(-f ** abs(e))], 90)

    # ---- L2 C09: Números racionais (IV) ----
    elif cap_key == "L02_C09":
        add("Na notação científica a · 10ⁿ, a mantissa 'a' deve satisfazer:", "1 ≤ a < 10", ["0 < a < 1", "10 ≤ a < 100", "a > 0 qualquer"], 60)
        while len(qs) < n_total:
            t = rng.choice(["nc_big", "nc_small", "raiz_f", "raiz_d"])
            if t == "nc_big":
                m = rng.choice([1.2, 1.5, 2.3, 2.5, 3.4, 3.8, 4.5, 5.2, 6.4, 7.5, 8.1, 9.2])
                e = rng.randint(3, 7)
                num_str = f"{int(round(m * (10 ** e))):,}".replace(",", " ")
                ms = str(m).replace(".", ",")
                add(f"Escreva {num_str} em notação científica:", f"{ms} · 10^{e}", [f"{ms} · 10^{e-1}", f"{ms} · 10^{e+1}", f"{ms} · 10^−{e}"], 90)
            elif t == "nc_small":
                m = rng.choice([1.4, 2.5, 3.2, 4.6, 5.8, 6.1, 7.3, 8.5, 9.4])
                e = rng.randint(2, 5)
                dec_str = f"{m * (10 ** -e):.{e+1}f}".replace(".", ",")
                ms = str(m).replace(".", ",")
                add(f"Escreva {dec_str} em notação científica:", f"{ms} · 10^−{e}", [f"{ms} · 10^{e}", f"{ms} · 10^−{e+1}", f"{ms} · 10^−{e-1}"], 90)
            elif t == "raiz_f":
                a, b = rng.sample([1,2,3,4,5,6,7,8,9,10,11,12], 2)
                if math.gcd(a, b) != 1: continue
                add(f"Calcule √({a*a}/{b*b}):", f"{a}/{b}", [f"{a*a}/{b}", f"{a}/{b*b}", f"{b}/{a}"], 60)
            else:
                k = rng.choice([2,3,4,5,6,7,8,9,11,12])
                rad = f"{(k*k)/100:.2f}".replace(".", ",")
                res = f"{k/10:.1f}".replace(".", ",")
                add(f"Qual é o valor de √{rad}?", res, [f"0,0{k}", str(k), f"{(k*2)/10:.1f}".replace(".", ",")], 90)

    # ---- L2 G02: Geometria Cap 2 — Simetria e transformações ----
    elif cap_key == "L02_G02":
        add("Qual isometria apenas desliza a figura sem girar nem espelhar?", "Translação", ["Rotação", "Reflexão", "Ampliação"], 60)
        add("Translação, rotação e reflexão preservam forma e tamanho, sendo chamadas de:", "Isometrias", ["Homotetias", "Distorções", "Proporções"], 60)
        add("Qual transformação leva qualquer ponto (x, y) em (y, x)?", "Reflexão na reta y = x", ["Rotação de 90°", "Reflexão no eixo x", "Translação"], 60)
        while len(qs) < n_total:
            x, y = rng.choice([-5,-4,-3,-2,-1,1,2,3,4,5]), rng.choice([-5,-4,-3,-2,-1,1,2,3,4,5])
            t = rng.choice(["trans", "rot90", "rot180", "rot270", "refl_y"])
            if t == "trans":
                dx, dy = rng.choice([-4,-3,-2,2,3,4]), rng.choice([-4,-3,-2,2,3,4])
                add(f"Transladando ({x}, {y}) pelo vetor ({fmt_int(dx)}, {fmt_int(dy)}), obtemos:", f"({x+dx}, {y+dy})", [f"({x-dx}, {y-dy})", f"({x+dy}, {y+dx})", f"({x*dx}, {y*dy})"], 90)
            elif t == "rot90":
                add(f"Girando ({x}, {y}) em 90° anti-horário na origem, obtemos:", f"({-y}, {x})", [f"({y}, {-x})", f"({-x}, {-y})", f"({x}, {-y})"], 90)
            elif t == "rot180":
                add(f"Girando ({x}, {y}) em 180° em torno da origem, obtemos:", f"({-x}, {-y})", [f"({-y}, {x})", f"({x}, {-y})", f"({-x}, {y})"], 60)
            elif t == "rot270":
                add(f"Girando ({x}, {y}) em 90° no sentido horário na origem, obtemos:", f"({y}, {-x})", [f"({-y}, {x})", f"({-x}, {-y})", f"({-x}, {y})"], 90)
            else:
                add(f"Refletindo ({x}, {y}) no eixo y e depois transladando (+2, 0), obtemos:", f"({-x+2}, {y})", [f"({x+2}, {-y})", f"({-x-2}, {y})", f"({-x}, {y+2})"], 120)

    # ---- L3 C10: Operações com Números Decimais ----
    elif cap_key == "L03_C10":
        add("Na adição e subtração de números decimais, a regra principal é:", "Alinhar vírgula embaixo de vírgula", ["Somar as casas decimais", "Cortar as vírgulas", "Multiplicar por 100"], 60)
        add("Multiplicar um número decimal por 100 desloca a vírgula:", "2 casas para a direita", ["2 casas para a esquerda", "1 casa para a direita", "3 casas para a direita"], 60)
        add("Dividir um número decimal por 0,5 equivale a:", "Multiplicar por 2", ["Dividir por 2", "Multiplicar por 5", "Dividir por 10"], 60)
        while len(qs) < n_total:
            t = rng.choice(["add", "sub", "mul", "div"])
            if t == "add":
                a = rng.randint(11, 89) / 10
                b = rng.randint(15, 95) / 100
                r = round(a + b, 2)
                add(f"Calcule {fmt_dec(a,1)} + {fmt_dec(b,2)}:", fmt_dec(r, 2), [fmt_dec(round(r + 0.1, 2), 2), fmt_dec(round(r - 0.1, 2), 2), fmt_dec(round(r + 1, 2), 2)], 90)
            elif t == "sub":
                a = rng.randint(50, 150) / 10
                b = rng.randint(105, 485) / 100
                r = round(a - b, 2)
                add(f"Calcule {fmt_dec(a,1)} − {fmt_dec(b,2)}:", fmt_dec(r, 2), [fmt_dec(round(r + 0.1, 2), 2), fmt_dec(round(r - 0.1, 2), 2), fmt_dec(round(a + b, 2), 2)], 90)
            elif t == "mul":
                a = rng.choice([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2.4, 2.5])
                b = rng.choice([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5])
                r = round(a * b, 3)
                add(f"Calcule {fmt_dec(a,1)} · {fmt_dec(b,1)}:", fmt_dec(r, 3), [fmt_dec(round(r * 10, 3), 3), fmt_dec(round(r / 10, 4), 4), fmt_dec(round(r + 0.1, 3), 3)], 90)
            else:
                q = rng.randint(2, 15)
                d = rng.choice([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5])
                a = round(q * d, 2)
                add(f"Calcule o quociente {fmt_dec(a,2)} ÷ {fmt_dec(d,1)}:", str(q), [fmt_dec(q / 10, 2), str(q * 10), str(q + 1)], 120)

    # ---- L3 C11: Dos Decimais à Linguagem Algébrica ----
    elif cap_key == "L03_C11":
        add("Como escrevemos 'o triplo de um número somado a 5'?", "3x + 5", ["x³ + 5", "3(x + 5)", "x/3 + 5"], 60)
        add("Como escrevemos 'a metade de um número menos 4'?", "x/2 − 4", ["2x − 4", "(x − 4)/2", "x − 4/2"], 60)
        add("Se a = b, então a + 7 = b + 7 ilustra o:", "Princípio aditivo da igualdade", ["Princípio multiplicativo", "Regra de sinais", "Cancelamento"], 60)
        add("O perímetro de um quadrado de lado L é expresso por:", "4L", ["L²", "2L", "L + 4"], 60)
        while len(qs) < n_total:
            t = rng.choice(["vn", "bal", "expr_dec"])
            if t == "vn":
                a, b, x = rng.randint(2, 6), rng.randint(-8, 10), rng.randint(-3, 7)
                if b == 0: b = 3
                r = a * x + b
                s_b = f"+ {b}" if b > 0 else f"− {abs(b)}"
                add(f"Qual é o valor numérico de {a}x {s_b} para x = {fmt_int(x)}?", fmt_int(r), [fmt_int(r + a), fmt_int(r - a), fmt_int(a * x - b)], 90)
            elif t == "bal":
                a, x, b = rng.randint(2, 5), rng.randint(2, 9), rng.randint(1, 12)
                rhs = a * x + b
                add(f"Na balança em equilíbrio {a}x + {b} = {rhs}, quanto vale x?", str(x), [str(x + 1), str(x + 2), str(rhs - b)], 90)
            else:
                a = rng.choice([4.5, 5.2, 6.4, 7.5, 8.6, 9.5])
                b = rng.choice([0.5, 1.2, 1.5, 2.0])
                c = rng.choice([2, 3])
                r = round(a - b * c, 2)
                add(f"Calcule {fmt_dec(a,1)} − {fmt_dec(b,1)} · {c}:", fmt_dec(r, 2), [fmt_dec(round((a - b) * c, 2), 2), fmt_dec(round(a + b * c, 2), 2), fmt_dec(round(r + 1, 2), 2)], 120)

    # ---- L3 G03: Geometria Cap 3 — Ângulos: construções ----
    elif cap_key == "L03_G03":
        add("Dois ângulos opostos pelo vértice (OPV) são sempre:", "Congruentes (mesma medida)", ["Complementares", "Retos", "Nulos"], 60)
        add("Ângulos consecutivos que não possuem pontos internos em comum são:", "Adjacentes", ["Opostos pelo vértice", "Obtusos", "Congruentes"], 60)
        add("A bissetriz de um ângulo reto (90°) forma dois ângulos de:", "45°", ["30°", "60°", "90°"], 60)
        add("As bissetrizes de dois ângulos adjacentes suplementares formam sempre:", "90°", ["45°", "180°", "60°"], 90)
        while len(qs) < n_total:
            t = rng.choice(["class", "biss", "opv_sup", "eq_biss", "eq_opv"])
            if t == "class":
                ang = rng.choice([18, 35, 48, 62, 75, 89, 90, 95, 112, 128, 145, 162, 180])
                cl = "Agudo" if ang < 90 else ("Reto" if ang == 90 else ("Obtuso" if ang < 180 else "Raso"))
                add(f"Como se classifica um ângulo de {ang}°?", cl, [o for o in ["Agudo","Reto","Obtuso","Raso"] if o != cl], 60)
            elif t == "biss":
                ang = rng.randrange(24, 176, 4)
                half = ang // 2
                add(f"A bissetriz de um ângulo de {ang}° o divide em dois ângulos de:", f"{half}°", [f"{half + 2}°", f"{ang * 2}°", f"{180 - ang}°"], 60)
            elif t == "opv_sup":
                ang = rng.randrange(22, 158, 2)
                sup = 180 - ang
                add(f"Duas retas se cruzam formando {ang}°. Quanto mede o ângulo adjacente suplementar?", f"{sup}°", [f"{ang}°", f"{abs(90 - ang)}°", f"{sup - 10}°"], 90)
            elif t == "eq_biss":
                x = rng.randint(8, 28)
                b = rng.randint(4, 18)
                # 2x + b = 3x - (x - b)
                c = x - b
                if c <= 0: continue
                add(f"Se OP é bissetriz com m(AÔP)=2x+{b}° e m(PÔB)=3x−{c}°, quanto vale x?", f"{x}°", [f"{x+4}°", f"{x-3}°", f"{2*x}°"], 120)
            else:
                x = rng.randint(10, 30)
                k = rng.randint(5, 20)
                ang = 2 * x + k
                c = 4 * x - ang
                if c <= 0 or ang >= 160: continue
                add(f"Dois ângulos OPV medem 4x−{c}° e 2x+{k}°. Quanto mede cada ângulo?", f"{ang}°", [f"{x}°", f"{180 - ang}°", f"{ang + 10}°"], 120)

    return qs[:n_total]

CAPITULOS = [
    ("L01_C01", 1, "C01", "Números inteiros"),
    ("L01_C02", 1, "C02", "Operações com números inteiros (I)"),
    ("L01_C03", 1, "C03", "Operações com números inteiros (II)"),
    ("L01_C04", 1, "C04", "Expressões, múltiplos e divisores"),
    ("L01_C05", 1, "C05", "MMC e MDC"),
    ("L01_G01", 1, "G01", "Geometria — Simetria e movimento"),
    ("L02_C06", 2, "C06", "Números racionais (I)"),
    ("L02_C07", 2, "C07", "Números racionais (II)"),
    ("L02_C08", 2, "C08", "Números racionais (III)"),
    ("L02_C09", 2, "C09", "Números racionais (IV)"),
    ("L02_G02", 2, "G02", "Geometria — Simetria e transformações"),
    ("L03_C10", 3, "C10", "Operações com Números Decimais"),
    ("L03_C11", 3, "C11", "Dos Decimais à Linguagem Algébrica"),
    ("L03_G03", 3, "G03", "Geometria — Ângulos: construções"),
]

if __name__ == "__main__":
    total_files = 0
    total_qs = 0
    for idx, (key, lv, code, titulo) in enumerate(CAPITULOS, 1):
        banco = gerar_banco(key, 35, seed=7000 + idx * 17)
        k1, k2 = banco[:10], banco[10:35]
        f1 = f"CMAT_7EF_L{lv:02d}_{code}_K1_Sala_10q.xlsx"
        f2 = f"CMAT_7EF_L{lv:02d}_{code}_K2_Revisao_25q.xlsx"
        write_kahoot_xlsx(f1, f"[CMAT • 7EF] L{lv:02d} • {code} • K1 — {titulo} (Sala • 10q)", k1)
        write_kahoot_xlsx(f2, f"[CMAT • 7EF] L{lv:02d} • {code} • K2 — {titulo} (Revisão • 25q)", k2)
        total_files += 2
        total_qs += len(k1) + len(k2)
    print(f"Kahoots 7º Ano (L1–L3) gerados com sucesso: {total_files} arquivos .xlsx • {total_qs} questões!")
