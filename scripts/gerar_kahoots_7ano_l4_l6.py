# -*- coding: utf-8 -*-
"""Gera os 28 arquivos Kahoot! (.xlsx) dos Livros 4, 5 e 6 do 7º Ano (14 capítulos × 2 fases = 490 questões).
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
    seen = []
    for o in opts:
        if o not in seen:
            seen.append(o)
    while len(seen) < 4:
        seen.append(f"{correct}*")
    rng.shuffle(seen)
    corr_idx = seen.index(str(correct)) + 1
    return (enun, seen, corr_idx, tempo)

def fmt_num(n):
    if isinstance(n, float) and n.is_integer():
        n = int(n)
    if isinstance(n, int):
        return f"−{abs(n)}" if n < 0 else str(n)
    s = f"{n:.2f}".rstrip("0").rstrip(".")
    return s.replace(".", ",").replace("-", "−")

def fmt_brl(val):
    s = f"{val:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return f"R$ {s}"

def fmt_frac(fr):
    if fr.denominator == 1:
        return fmt_num(fr.numerator)
    return f"−{abs(fr.numerator)}/{fr.denominator}" if fr.numerator < 0 else f"{fr.numerator}/{fr.denominator}"

def gerar_banco(cap_key, n_total, seed):
    rng = random.Random(seed)
    qs = []
    used = set()

    def add(enun, corr, dists, tempo=60):
        if enun in used or len(enun) > 120:
            return False
        d_clean = []
        for d in dists:
            s = str(d)
            if s != str(corr) and s not in d_clean and len(s) <= 75:
                d_clean.append(s)
        if len(d_clean) < 3:
            return False
        used.add(enun)
        qs.append(make_q(rng, enun, corr, d_clean[:3], tempo))
        return True

    # ---- L04_C12: Equações do 1º grau com uma incógnita ----
    if cap_key == "L04_C12":
        add("Em uma equação do 1º grau, a raiz é o valor de x que:", "Torna a igualdade verdadeira", ["Zera todos os coeficientes", "Sempre é positivo", "Dobra o segundo membro"], 60)
        add("Qual equação traduz 'o triplo de um número menos 4 é igual a 11'?", "3x − 4 = 11", ["3(x − 4) = 11", "x/3 − 4 = 11", "3x + 4 = 11"], 60)
        while len(qs) < n_total:
            t = rng.choice(["ax_b", "dois_lados", "parenteses", "frac", "problema"])
            if t == "ax_b":
                a = rng.randint(2, 9)
                x = rng.randint(-12, 15)
                b = rng.randint(1, 20)
                c = a * x + b
                add(f"Resolva a equação {a}x + {b} = {fmt_num(c)}:", f"x = {fmt_num(x)}", [f"x = {fmt_num(x+2)}", f"x = {fmt_num(-x if x!=0 else 3)}", f"x = {fmt_num(x-1)}"], 60)
            elif t == "dois_lados":
                a = rng.randint(4, 9)
                d = rng.randint(1, a - 1)
                x = rng.randint(-8, 12)
                b = rng.randint(2, 18)
                e = (a - d) * x + b
                add(f"Qual é a raiz de {a}x + {b} = {d}x + {fmt_num(e)}?", f"x = {fmt_num(x)}", [f"x = {fmt_num(x+1)}", f"x = {fmt_num(x-2)}", f"x = {fmt_num(-x if x!=0 else 4)}"], 90)
            elif t == "parenteses":
                a = rng.randint(2, 6)
                b = rng.randint(1, 7)
                x = rng.randint(1, 12)
                c = a * (x + b)
                add(f"Resolva: {a}(x + {b}) = {c}", f"x = {x}", [f"x = {x+b}", f"x = {x+2}", f"x = {max(0, x-1)}"], 90)
            elif t == "frac":
                d = rng.choice([2, 3, 4, 5])
                k = rng.randint(2, 12)
                b = rng.randint(1, 10)
                x = d * k
                c = k + b
                add(f"Resolva a equação x/{d} + {b} = {c}:", f"x = {x}", [f"x = {k}", f"x = {x+d}", f"x = {c*d}"], 90)
            else:
                x = rng.randint(5, 25)
                b = rng.randint(3, 15)
                tot = 2 * x + b
                add(f"O dobro de um número somado a {b} resulta em {tot}. Qual é esse número?", str(x), [str(x + 2), str(x - 1), str(tot - b)], 90)

    # ---- L04_C13: Sistemas de equações e Inequações do 1º grau ----
    elif cap_key == "L04_C13":
        add("Ao multiplicar ambos os membros de uma inequação por −1, o sinal de desigualdade:", "Inverte de sentido", ["Permanece igual", "Vira igualdade", "Desaparece"], 60)
        add("Qual par ordenado (x, y) satisfaz x + y = 10 e x − y = 2?", "(6, 4)", ["(4, 6)", "(8, 2)", "(7, 3)"], 60)
        while len(qs) < n_total:
            t = rng.choice(["sist_soma", "sist_subst", "ineq_pos", "ineq_neg", "sist_prob"])
            if t == "sist_soma":
                x = rng.randint(2, 15)
                y = rng.randint(1, 12)
                if x == y: continue
                s, d = x + y, x - y
                add(f"No sistema x + y = {s} e x − y = {fmt_num(d)}, qual é o par (x, y)?", f"({x}, {y})", [f"({y}, {x})", f"({x+1}, {y-1})", f"({x-1}, {y+1})"], 90)
            elif t == "sist_subst":
                y = rng.randint(2, 10)
                k = rng.choice([2, 3])
                x = k * y
                s = x + y
                add(f"Se x = {k}y e x + y = {s}, quanto valem x e y?", f"x = {x} e y = {y}", [f"x = {y} e y = {x}", f"x = {x+k} e y = {y+1}", f"x = {s-1} e y = 1"], 90)
            elif t == "ineq_pos":
                a = rng.randint(2, 7)
                k = rng.randint(1, 12)
                b = rng.randint(1, 15)
                c = a * k + b
                add(f"Qual é a solução da inequação {a}x + {b} > {c}?", f"x > {k}", [f"x < {k}", f"x ≥ {k}", f"x > {k+2}"], 60)
            elif t == "ineq_neg":
                a = rng.randint(2, 6)
                k = rng.randint(-8, 8)
                c = -a * k
                add(f"Resolva a inequação −{a}x < {fmt_num(c)}:", f"x > {fmt_num(k)}", [f"x < {fmt_num(k)}", f"x > {fmt_num(-k if k!=0 else 2)}", f"x ≤ {fmt_num(k)}"], 90)
            else:
                m = rng.randint(4, 14)
                c = rng.randint(3, 12)
                tot = m + c
                rodas = 2 * m + 4 * c
                add(f"Um pátio tem {tot} veículos (motos e carros) e {rodas} rodas. Quantos carros há?", str(c), [str(m), str(c + 2), str(max(1, c - 2))], 120)

    # ---- L04_G04: Geometria — Paralelas, Complementares/Suplementares, Base 60 ----
    elif cap_key == "L04_G04":
        add("Dois ângulos alternos internos formados por retas paralelas e uma transversal são:", "Congruentes (iguais)", ["Sempre complementares", "Sempre retos", "Sempre suplementares"], 60)
        add("Dois ângulos colaterais internos em retas paralelas cortadas por transversal somam:", "180°", ["90°", "360°", "120°"], 60)
        add("No sistema sexagesimal (base 60), 1° equivale a:", "60′ (sessenta minutos)", ["100′ (cem minutos)", "60″ (sessenta segundos)", "360′"], 60)
        while len(qs) < n_total:
            t = rng.choice(["comp", "supl", "colat", "alt_eq", "conv_min", "soma_b60"])
            if t == "comp":
                a = rng.randint(12, 78)
                c = 90 - a
                add(f"Qual é a medida do complemento de um ângulo de {a}°?", f"{c}°", [f"{180-a}°", f"{c+10}°", f"{abs(c-5)}°"], 60)
            elif t == "supl":
                a = rng.randint(25, 165)
                s = 180 - a
                add(f"Qual é o suplemento de um ângulo de {a}°?", f"{s}°", [f"{abs(90-a)}°", f"{s+10}°", f"{360-a}°"], 60)
            elif t == "colat":
                a = rng.randint(35, 145)
                b = 180 - a
                add(f"Em paralelas cortadas por transversal, um colateral interno mede {a}°. Quanto mede o outro?", f"{b}°", [f"{a}°", f"{abs(90-a)}°", f"{b+15}°"], 60)
            elif t == "alt_eq":
                x = rng.randint(12, 35)
                k = rng.randint(5, 25)
                ang = 2 * x + k
                c = 3 * x - ang
                if c <= 0 or ang >= 160: continue
                add(f"Ângulos alternos internos medem 3x − {c}° e 2x + {k}°. Quanto vale x?", f"{x}°", [f"{ang}°", f"{x+5}°", f"{x-4}°"], 90)
            elif t == "conv_min":
                g = rng.randint(2, 9)
                m = rng.choice([10, 15, 20, 30, 45])
                tot = g * 60 + m
                add(f"Quantos minutos existem em {g}° {m}′?", f"{tot}′", [f"{g*100+m}′", f"{tot+60}′", f"{tot-10}′"], 60)
            else:
                g1, m1 = rng.randint(15, 50), rng.randint(35, 55)
                g2, m2 = rng.randint(10, 40), rng.randint(25, 50)
                mt = m1 + m2
                gt = g1 + g2 + mt // 60
                mr = mt % 60
                add(f"Calcule a soma em base 60: {g1}° {m1}′ + {g2}° {m2}′", f"{gt}° {mr}′", [f"{g1+g2}° {mt}′", f"{gt-1}° {mr}′", f"{gt+1}° {mr}′"], 90)

    # ---- L05_C14: Razões e Porcentagem ----
    elif cap_key == "L05_C14":
        add("Qual é a razão irredutível entre 18 e 24?", "3/4", ["6/8", "4/3", "2/3"], 60)
        add("A escala 1 : 50.000 significa que 1 cm no mapa equivale, na realidade, a:", "500 metros", ["50 metros", "5 km", "50 km"], 60)
        while len(qs) < n_total:
            t = rng.choice(["razao", "vel", "dens", "pct_val", "escala"])
            if t == "razao":
                f = rng.randint(2, 8)
                a, b = rng.choice([(2,3),(3,4),(3,5),(4,5),(5,6),(2,5),(3,7)])
                add(f"Simplifique a razão entre {a*f} e {b*f}:", f"{a}/{b}", [f"{b}/{a}", f"{a+1}/{b+1}", f"{a}/{b+1}"], 60)
            elif t == "vel":
                v = rng.choice([40, 50, 60, 75, 80, 90, 100, 110])
                h = rng.randint(2, 6)
                d = v * h
                add(f"Um carro percorre {d} km em {h} horas. Qual é sua velocidade média?", f"{v} km/h", [f"{v+10} km/h", f"{v-10} km/h", f"{d//2} km/h"], 60)
            elif t == "dens":
                den = rng.choice([25, 40, 50, 80, 120, 150, 200])
                area = rng.randint(4, 15)
                pop = den * area
                add(f"Uma região de {area} km² tem {pop} habitantes. Qual é a densidade demográfica?", f"{den} hab/km²", [f"{den*2} hab/km²", f"{den//2} hab/km²", f"{den+20} hab/km²"], 60)
            elif t == "pct_val":
                p = rng.choice([10, 15, 20, 25, 30, 40, 50, 60, 75])
                base = rng.choice([80, 120, 160, 200, 240, 300, 400, 500])
                res = base * p // 100
                add(f"Quanto é {p}% de {base}?", str(res), [str(res + 10), str(max(1, res - 10)), str(res * 2)], 60)
            else:
                esc_cm = rng.choice([20000, 50000, 100000, 200000])
                mapa_cm = rng.randint(3, 9)
                real_m = mapa_cm * esc_cm // 100
                if real_m >= 1000 and real_m % 1000 == 0:
                    corr = f"{real_m // 1000} km"
                    dists = [f"{real_m // 100} km", f"{real_m // 1000 * 10} km", f"{max(1, real_m // 1000 - 1)} km"]
                else:
                    corr = f"{real_m} m"
                    dists = [f"{real_m // 10} m", f"{real_m * 10} m", f"{real_m + 200} m"]
                add(f"Na escala 1:{esc_cm:,}.replace(',', '.') — {mapa_cm} cm no mapa valem quanto na real?".replace(".replace(',', '.')", "").replace(",", "."), corr, dists, 90)

    # ---- L05_C15: Proporções ----
    elif cap_key == "L05_C15":
        add("Na propriedade fundamental das proporções, o produto dos meios é igual ao:", "Produto dos extremos", ["Quociente dos extremos", "Soma dos extremos", "Dobro dos antecedentes"], 60)
        while len(qs) < n_total:
            t = rng.choice(["prop_x", "prop_eq", "div_dir", "quarta"])
            if t == "prop_x":
                a, b = rng.choice([(2,3),(3,4),(3,5),(4,5),(5,6),(2,7),(3,8)])
                k = rng.randint(2, 9)
                c, d = a * k, b * k
                add(f"Determine x na proporção {a}/{b} = {c}/x:", f"x = {d}", [f"x = {d+b}", f"x = {c+b}", f"x = {max(1, d-a)}"], 60)
            elif t == "prop_eq":
                a = rng.randint(2, 5)
                b = rng.randint(3, 7)
                x = rng.randint(2, 10)
                k = rng.randint(2, 4)
                # (x + p)/b = c/(b*k) -> x + p = c/k -> let's do x/a = (x + diff)/b with b > a
                if b <= a: b = a + rng.randint(1, 3)
                x = a * rng.randint(2, 6)
                diff = (b - a) * (x // a)
                add(f"Resolva a proporção x/{a} = (x + {diff})/{b}:", f"x = {x}", [f"x = {x+a}", f"x = {x+diff}", f"x = {max(1, x-a)}"], 90)
            elif t == "div_dir":
                p1, p2 = rng.choice([(2,3),(3,5),(2,5),(3,4),(4,5)])
                k = rng.choice([10, 15, 20, 25, 30, 40, 50])
                tot = (p1 + p2) * k
                add(f"Divida {tot} em partes diretamente proporcionais a {p1} e {p2}. Qual é a maior parte?", str(p2 * k), [str(p1 * k), str(tot // 2), str(p2 * k + k)], 90)
            else:
                a = rng.randint(2, 8)
                b = rng.randint(3, 9)
                k = rng.randint(2, 7)
                c = a * k
                x = b * k
                add(f"Qual é a quarta proporcional dos números {a}, {b} e {c}?", str(x), [str(x + 2), str(c + b - a), str(max(1, x - 3))], 60)

    # ---- L05_C16: Grandezas e Regra de Três ----
    elif cap_key == "L05_C16":
        add("Velocidade média e tempo para percorrer a mesma distância são grandezas:", "Inversamente proporcionais", ["Diretamente proporcionais", "Não proporcionais", "Sempre iguais"], 60)
        add("Quantidade de combustível gasto e distância percorrida (mesmo consumo) são:", "Diretamente proporcionais", ["Inversamente proporcionais", "Constantes", "Opostas"], 60)
        while len(qs) < n_total:
            t = rng.choice(["r3_dir", "r3_inv_vel", "r3_inv_op", "r3_comp"])
            if t == "r3_dir":
                u = rng.randint(3, 9)
                p = rng.choice([4, 5, 6, 8, 10, 12])
                u2 = rng.randint(u + 2, 18)
                add(f"Se {u} cadernos custam R$ {u*p}, quanto custarão {u2} cadernos iguais?", f"R$ {u2*p}", [f"R$ {u2*p+p}", f"R$ {(u2-1)*p}", f"R$ {u*p+u2}"], 60)
            elif t == "r3_inv_vel":
                v1, h1, v2 = rng.choice([(60,4,80),(80,3,60),(50,6,75),(90,4,60),(40,6,80),(60,5,100),(75,4,50),(100,3,60)])
                h2 = v1 * h1 // v2
                add(f"A {v1} km/h um trem faz o trajeto em {h1} h. A {v2} km/h, fará em quanto tempo?", f"{h2} h", [f"{h2+1} h", f"{h1+2} h", f"{max(1, h2-1)} h"], 90)
            elif t == "r3_inv_op":
                op1, d1, op2 = rng.choice([(4,12,6),(6,10,4),(3,16,8),(5,12,10),(8,9,6),(4,15,10),(6,12,9),(5,16,8)])
                d2 = op1 * d1 // op2
                add(f"{op1} operários pintam um muro em {d1} dias. Em quantos dias {op2} operários fariam o mesmo muro?", f"{d2} dias", [f"{d2+2} dias", f"{d1*op2//op1} dias", f"{max(1, d2-1)} dias"], 90)
            else:
                m1, p1, h1, m2, h2 = rng.choice([(2,120,3,4,5),(3,180,2,5,4),(4,200,5,6,3),(2,80,4,5,6),(3,150,5,4,6),(5,250,2,3,4)])
                p2 = p1 * m2 * h2 // (m1 * h1)
                add(f"{m1} máquinas fazem {p1} peças em {h1} h. Quantas peças {m2} máquinas fazem em {h2} h?", f"{p2} peças", [f"{p2+20} peças", f"{p2//2} peças", f"{p1+50} peças"], 120)

    # ---- L05_C17: Porcentagem, Acréscimos, Descontos e Juros Simples ----
    elif cap_key == "L05_C17":
        add("Um desconto de 20% equivale a multiplicar o preço original por:", "0,80", ["0,20", "1,20", "0,08"], 60)
        add("Um acréscimo de 15% equivale a multiplicar o preço original por:", "1,15", ["0,15", "0,85", "1,50"], 60)
        add("Na fórmula de juros simples J = C · i · t, o que representa C?", "Capital inicial", ["Custo final", "Comissão", "Crescimento"], 60)
        while len(qs) < n_total:
            t = rng.choice(["desc", "acres", "juros", "montante", "taxa"])
            if t == "desc":
                p = rng.choice([80, 120, 150, 200, 250, 300, 400, 500])
                d = rng.choice([10, 15, 20, 25, 30, 40])
                vf = p * (100 - d) / 100
                add(f"Um produto de R$ {p} recebeu {d}% de desconto. Qual é o novo preço?", fmt_brl(vf), [fmt_brl(p - d), fmt_brl(p * d / 100), fmt_brl(p * (100 + d) / 100)], 60)
            elif t == "acres":
                p = rng.choice([60, 100, 150, 200, 240, 300, 400, 500])
                a = rng.choice([10, 15, 20, 25, 30])
                vf = p * (100 + a) / 100
                add(f"Um ingresso de R$ {p} sofreu aumento de {a}%. Qual é o novo valor?", fmt_brl(vf), [fmt_brl(p + a), fmt_brl(p * (100 - a) / 100), fmt_brl(vf + 10)], 60)
            elif t == "juros":
                c = rng.choice([400, 500, 600, 800, 1000, 1200, 1500, 2000])
                i = rng.choice([2, 3, 4, 5])
                m = rng.randint(3, 10)
                j = c * i * m / 100
                add(f"Qual o juro simples de R$ {c} aplicado a {i}% a.m. durante {m} meses?", fmt_brl(j), [fmt_brl(c + j), fmt_brl(j / 2), fmt_brl(j + c * i / 100)], 90)
            elif t == "montante":
                c = rng.choice([500, 800, 1000, 1500, 2000])
                i = rng.choice([2, 3, 4, 5])
                m = rng.randint(2, 8)
                mt = c + c * i * m / 100
                add(f"Qual o montante de R$ {c} a juros simples de {i}% a.m. em {m} meses?", fmt_brl(mt), [fmt_brl(mt - c), fmt_brl(mt + 50), fmt_brl(c + i * m)], 90)
            else:
                a = rng.choice([10, 20, 25, 50])
                add(f"Um item de R$ 200 passou a custar R$ {200 + 2*a}. Qual foi o aumento percentual?", f"{a}%", [f"{a*2}%", f"{a//2}%", f"{a+5}%"], 60)

    # ---- L05_C18: Medidas: Perímetro e Áreas de Figuras Planas ----
    elif cap_key == "L05_C18":
        add("Quantos metros quadrados (m²) correspondem a 1 hectare (ha)?", "10.000 m²", ["1.000 m²", "100 m²", "100.000 m²"], 60)
        add("A fórmula da área de um triângulo de base b e altura h é:", "(b · h) / 2", ["b · h", "2 · (b + h)", "b + h / 2"], 60)
        while len(qs) < n_total:
            t = rng.choice(["ret", "tri", "trap", "los", "perim", "conv"])
            if t == "ret":
                b, h = rng.randint(5, 18), rng.randint(3, 14)
                if b == h: continue
                add(f"Qual é a área de um retângulo de base {b} cm e altura {h} cm?", f"{b*h} cm²", [f"{2*(b+h)} cm²", f"{b*h//2} cm²", f"{b+h} cm²"], 60)
            elif t == "tri":
                b, h = rng.randrange(4, 20, 2), rng.randint(3, 15)
                area = b * h // 2
                add(f"Calcule a área de um triângulo com base {b} cm e altura {h} cm:", f"{area} cm²", [f"{b*h} cm²", f"{area+b} cm²", f"{b+h} cm²"], 60)
            elif t == "trap":
                B = rng.randrange(8, 22, 2)
                b = rng.randrange(4, B, 2)
                h = rng.randint(3, 12)
                area = (B + b) * h // 2
                add(f"Um trapézio tem bases {B} cm e {b} cm e altura {h} cm. Qual é sua área?", f"{area} cm²", [f"{(B+b)*h} cm²", f"{B*h} cm²", f"{area+h} cm²"], 90)
            elif t == "los":
                D = rng.randrange(8, 24, 2)
                d = rng.randrange(4, D, 2)
                area = D * d // 2
                add(f"Qual é a área de um losango com diagonais {D} cm e {d} cm?", f"{area} cm²", [f"{D*d} cm²", f"{D+d} cm²", f"{area+4} cm²"], 60)
            elif t == "perim":
                l = rng.randint(5, 25)
                add(f"Qual é o perímetro de um quadrado cuja área mede {l*l} cm²?", f"{4*l} cm", [f"{l} cm", f"{2*l} cm", f"{l*l} cm"], 90)
            else:
                m2 = rng.randint(2, 15)
                add(f"Converta {m2} m² para centímetros quadrados (cm²):", f"{m2*10000:,} cm²".replace(",", "."), [f"{m2*100} cm²", f"{m2*1000:,} cm²".replace(",", "."), f"{m2*100000:,} cm²".replace(",", ".")], 60)

    # ---- L05_G05: Geometria — Operações com Medidas de Ângulos ----
    elif cap_key == "L05_G05":
        add("Para subtrair 40° 15′ − 12° 40′, devemos 'pedir emprestado' 1° que vale:", "60′ (ficando 39° 75′)", ["100′ (ficando 39° 115′)", "10′ (ficando 39° 25′)", "30′ (ficando 39° 45′)"], 60)
        while len(qs) < n_total:
            t = rng.choice(["soma", "sub", "mult", "div"])
            if t == "soma":
                g1, m1 = rng.randint(10, 60), rng.randint(30, 55)
                g2, m2 = rng.randint(10, 50), rng.randint(20, 50)
                mt = m1 + m2
                gt = g1 + g2 + mt // 60
                mr = mt % 60
                add(f"Quanto vale {g1}° {m1}′ + {g2}° {m2}′?", f"{gt}° {mr}′", [f"{g1+g2}° {mt}′", f"{gt-1}° {mr}′", f"{gt}° {(mr+10)%60}′"], 90)
            elif t == "sub":
                g1 = rng.randint(40, 120)
                m1 = rng.randint(5, 25)
                g2 = rng.randint(10, g1 - 5)
                m2 = rng.randint(30, 55)
                gt = (g1 - 1) - g2
                mt = (m1 + 60) - m2
                add(f"Calcule {g1}° {m1}′ − {g2}° {m2}′:", f"{gt}° {mt}′", [f"{g1-g2}° {abs(m1-m2)}′", f"{gt+1}° {mt}′", f"{gt}° {mt-10}′"], 90)
            elif t == "mult":
                g, m = rng.randint(10, 35), rng.choice([20, 25, 30, 40, 45])
                k = rng.choice([2, 3, 4])
                tot = (g * 60 + m) * k
                add(f"Quanto vale {k} · ({g}° {m}′)?", f"{tot//60}° {tot%60}′", [f"{g*k}° {m*k}′", f"{tot//60 - 1}° {tot%60}′", f"{tot//60 + 1}° {tot%60}′"], 90)
            else:
                g = rng.randrange(21, 95, 2)
                m = rng.choice([10, 20, 30, 40, 50])
                tot = (g * 60 + m) // 2
                add(f"Qual é a metade (bissetriz) de {g}° {m}′?", f"{tot//60}° {tot%60}′", [f"{g//2}° {m//2}′", f"{tot//60 + 1}° {tot%60}′", f"{tot//60}° {(tot%60+15)%60}′"], 90)

    # ---- L05_G06: Geometria — Triângulos e Medidas de Tempo ----
    elif cap_key == "L05_G06":
        add("Qual é a soma dos ângulos internos de qualquer triângulo?", "180°", ["360°", "90°", "270°"], 60)
        add("Um triângulo com os três lados de medidas iguais é chamado de:", "Equilátero", ["Isósceles", "Escaleno", "Retângulo"], 60)
        add("Pela condição de existência de triângulos, cada lado deve ser menor que:", "A soma dos outros dois lados", ["A diferença dos outros dois", "O produto dos outros dois", "A metade do perímetro"], 60)
        while len(qs) < n_total:
            t = rng.choice(["soma_ang", "exist", "class_ang", "tempo_soma", "tempo_conv"])
            if t == "soma_ang":
                a = rng.randint(25, 85)
                b = rng.randint(25, 130 - a)
                c = 180 - a - b
                add(f"Um triângulo tem ângulos de {a}° e {b}°. Quanto mede o terceiro ângulo?", f"{c}°", [f"{c+10}°", f"{180-c}°", f"{abs(a-b)}°"], 60)
            elif t == "exist":
                a, b = rng.randint(4, 10), rng.randint(5, 11)
                ok = a + b - 2
                bad1, bad2, bad3 = a + b, a + b + 3, a + b + 6
                add(f"Com lados de {a} cm e {b} cm, qual medida pode formar um triângulo?", f"{ok} cm", [f"{bad1} cm", f"{bad2} cm", f"{bad3} cm"], 60)
            elif t == "class_ang":
                a = rng.randint(95, 140)
                b = rng.randint(15, 165 - a)
                c = 180 - a - b
                add(f"Um triângulo de ângulos {a}°, {b}° e {c}° é classificado como:", "Obtusângulo", ["Acutângulo", "Retângulo", "Equilátero"], 60)
            elif t == "tempo_soma":
                h1, m1 = rng.randint(1, 5), rng.randint(35, 55)
                h2, m2 = rng.randint(1, 4), rng.randint(20, 50)
                mt = m1 + m2
                ht = h1 + h2 + mt // 60
                mr = mt % 60
                add(f"Um filme durou {h1}h {m1}min e os extras {h2}h {m2}min. Tempo total:", f"{ht}h {mr}min", [f"{h1+h2}h {mt}min", f"{ht-1}h {mr}min", f"{ht+1}h {mr}min"], 60)
            else:
                h = rng.randint(2, 7)
                m = rng.choice([15, 20, 30, 45])
                tot = h * 60 + m
                add(f"Quantos minutos há em {h}h {m}min?", f"{tot} min", [f"{h*100+m} min", f"{tot+60} min", f"{tot-15} min"], 60)

    # ---- L06_C18: Volume e Capacidade ----
    elif cap_key == "L06_C18":
        add("Qual é a relação exata entre volume e capacidade?", "1 dm³ = 1 litro", ["1 cm³ = 1 litro", "1 m³ = 10 litros", "1 dm³ = 100 litros"], 60)
        add("Quantos litros cabem em 1 metro cúbico (1 m³)?", "1.000 litros", ["100 litros", "10 litros", "10.000 litros"], 60)
        while len(qs) < n_total:
            t = rng.choice(["bloc", "cubo", "cap_l", "cap_ml", "conv_m3"])
            if t == "bloc":
                a, b, c = rng.randint(2, 9), rng.randint(2, 8), rng.randint(2, 7)
                add(f"Qual é o volume de um bloco retangular de {a} cm × {b} cm × {c} cm?", f"{a*b*c} cm³", [f"{a+b+c} cm³", f"{2*(a*b+a*c+b*c)} cm³", f"{a*b*c*2} cm³"], 60)
            elif t == "cubo":
                a = rng.randint(2, 11)
                add(f"Qual é o volume de um cubo de aresta {a} cm?", f"{a**3} cm³", [f"{6*a*a} cm³", f"{a*a} cm³", f"{3*a} cm³"], 60)
            elif t == "cap_l":
                a, b, c = rng.randint(2, 6), rng.randint(2, 5), rng.randint(2, 5)
                v = a * b * c
                add(f"Um aquário mede {a} dm × {b} dm × {c} dm. Quantos litros de água cabem nele?", f"{v} L", [f"{v*10} L", f"{v*100} L", f"{v*1000} L"], 60)
            elif t == "cap_ml":
                l = rng.choice([0.5, 1.5, 2, 2.5, 3, 4, 5, 7.5])
                ml = int(l * 1000)
                add(f"Quantos mililitros (mL) há em {fmt_num(l)} litros?", f"{ml:,} mL".replace(",", "."), [f"{ml//10} mL", f"{ml*10:,} mL".replace(",", "."), f"{ml//100} mL"], 60)
            else:
                m3 = rng.choice([1.5, 2, 2.5, 3, 4, 5, 6, 8, 12])
                lit = int(m3 * 1000)
                add(f"Uma caixa-d'água de {fmt_num(m3)} m³ armazena quantos litros?", f"{lit:,} L".replace(",", "."), [f"{lit//10} L", f"{lit//100} L", f"{lit*10:,} L".replace(",", ".")], 60)

    # ---- L06_C19: Probabilidade e Estatística ----
    elif cap_key == "L06_C19":
        add("Um evento cuja probabilidade é igual a 1 (ou 100%) é chamado de:", "Evento certo", ["Evento impossível", "Evento aleatório", "Evento nulo"], 60)
        add("Em uma pesquisa, o subconjunto representativo escolhido para ser analisado chama-se:", "Amostra", ["População", "Censo", "Variável"], 60)
        while len(qs) < n_total:
            t = rng.choice(["dado", "urna", "pct_prob", "comp_prob"])
            if t == "dado":
                ev, fav = rng.choice([
                    ("sair número par", 3), ("sair número menor que 3", 2),
                    ("sair o número 6", 1), ("sair número maior que 2", 4),
                    ("sair múltiplo de 3", 2), ("sair número primo (2, 3 ou 5)", 3)
                ])
                fr = Fraction(fav, 6)
                dists = [fmt_frac(Fraction((fav % 5) + 1, 6)), f"{fav}/5", fmt_frac(Fraction(6 - fav, 6)) if fav != 3 else "1/6"]
                add(f"Ao lançar um dado comum de 6 faces, qual a probabilidade de {ev}?", fmt_frac(fr), dists, 60)
            elif t == "urna":
                v = rng.randint(2, 9)
                a = rng.randint(2, 11)
                tot = v + a
                fr = Fraction(v, tot)
                add(f"Uma urna tem {v} bolas verdes e {a} azuis. Qual a probabilidade de sortear verde?", fmt_frac(fr), [fmt_frac(Fraction(a, tot)), f"{v}/{a}", fmt_frac(Fraction(1, tot))], 60)
            elif t == "pct_prob":
                tot = rng.choice([20, 25, 40, 50, 100])
                fav = rng.choice([tot//10, tot//5, tot//4, tot//2, 3*tot//5, 3*tot//4])
                if fav == 0: continue
                pct = fav * 100 // tot
                add(f"Em uma rifa de {tot} números, Ana comprou {fav}. Qual sua chance de ganhar?", f"{pct}%", [f"{100-pct}%", f"{pct+5}%", f"{max(1, pct//2)}%"], 60)
            else:
                p = rng.choice([15, 20, 25, 30, 35, 40, 65, 70, 80])
                add(f"Se a probabilidade de chover hoje é {p}%, qual a chance de NÃO chover?", f"{100-p}%", [f"{p}%", f"{100-p-10}%", f"{min(99, 100-p+10)}%"], 60)

    # ---- L06_C20: Gráficos e Medidas Estatísticas ----
    elif cap_key == "L06_C20":
        add("Qual gráfico é mais indicado para mostrar partes percentuais de um todo (100%)?", "Gráfico de setores (pizza)", ["Gráfico de linhas", "Histograma", "Reta numérica"], 60)
        add("No gráfico de setores, 25% do total corresponde a um ângulo central de:", "90°", ["45°", "180°", "72°"], 60)
        add("A medida que representa o valor que aparece com MAIOR frequência é a:", "Moda", ["Média aritmética", "Mediana", "Amplitude"], 60)
        while len(qs) < n_total:
            t = rng.choice(["media", "mediana", "moda", "amp", "setor", "pond"])
            if t == "media":
                m = rng.randint(5, 16)
                d1, d2 = rng.randint(1, 4), rng.randint(1, 4)
                vals = [m - d1, m + d1, m - d2, m + d2]
                rng.shuffle(vals)
                add(f"Qual é a média aritmética dos números {', '.join(map(str, vals))}?", str(m), [str(m + 1), str(m - 1), str(sum(vals))], 60)
            elif t == "mediana":
                nums = sorted(rng.sample(range(4, 30), 5))
                med = nums[2]
                shuf = nums[:]
                rng.shuffle(shuf)
                add(f"Qual é a mediana do conjunto {{{', '.join(map(str, shuf))}}}?", str(med), [str(nums[1]), str(nums[3]), str(shuf[2] if shuf[2]!=med else nums[0])], 60)
            elif t == "moda":
                m = rng.randint(3, 18)
                outros = rng.sample([x for x in range(2, 20) if x != m], 3)
                vals = [m, m, m] + outros
                rng.shuffle(vals)
                add(f"Qual é a moda dos dados: {', '.join(map(str, vals))}?", str(m), [str(outros[0]), str(outros[1]), str(outros[2])], 60)
            elif t == "amp":
                nums = rng.sample(range(5, 45), 5)
                amp = max(nums) - min(nums)
                add(f"Qual é a amplitude do conjunto {{{', '.join(map(str, nums))}}}?", str(amp), [str(max(nums)), str(min(nums)), str(amp + 2)], 60)
            elif t == "setor":
                pct = rng.choice([10, 15, 20, 30, 35, 40, 45, 50, 60, 75])
                ang = pct * 360 // 100
                add(f"Em um gráfico de setores, qual ângulo central representa {pct}%?", f"{ang}°", [f"{pct}°", f"{ang+18}°", f"{360-ang}°"], 60)
            else:
                n1, n2 = rng.randint(5, 9), rng.randint(6, 10)
                if n1 == n2: continue
                mp = (n1 * 2 + n2 * 3) / 5
                add(f"Calcule a média ponderada das notas {n1} (peso 2) e {n2} (peso 3):", fmt_num(mp), [fmt_num((n1+n2)/2), fmt_num(mp+0.4), fmt_num(mp-0.4)], 90)

    # ---- L06_G07: Geometria — Polígonos, Quadriláteros e Circunferência ----
    elif cap_key == "L06_G07":
        add("Qual é a soma dos ângulos externos de qualquer polígono convexo?", "360°", ["180°", "540°", "Depende do número de lados"], 60)
        add("Qual é a razão constante entre o comprimento C de uma circunferência e seu diâmetro d?", "π (aprox. 3,14)", ["2", "r²", "360"], 60)
        add("Todo quadrado é também:", "Retângulo e losango", ["Apenas trapézio", "Pentágono regular", "Triângulo retângulo"], 60)
        while len(qs) < n_total:
            t = rng.choice(["si", "ai", "ae", "circ_c", "circ_d", "quad_ang"])
            if t == "si":
                n, nome = rng.choice([(4,"quadrilátero"),(5,"pentágono"),(6,"hexágono"),(7,"heptágono"),(8,"octógono"),(9,"eneágono"),(10,"decágono"),(12,"dodecágono")])
                si = (n - 2) * 180
                add(f"Qual é a soma dos ângulos internos de um {nome} ({n} lados)?", f"{si}°", [f"{n*180}°", f"{si-180}°", f"{si+180}°"], 60)
            elif t == "ai":
                n, nome = rng.choice([(4,"quadrado"),(5,"pentágono regular"),(6,"hexágono regular"),(8,"octógono regular"),(9,"eneágono regular"),(10,"decágono regular"),(12,"dodecágono regular")])
                ai = (n - 2) * 180 // n
                add(f"Quanto mede cada ângulo interno de um {nome}?", f"{ai}°", [f"{360//n}°", f"{ai+15}°", f"{180-ai}°"], 90)
            elif t == "ae":
                n = rng.choice([4, 5, 6, 8, 9, 10, 12, 15, 18, 20])
                ae = 360 // n
                add(f"Quanto mede cada ângulo externo de um polígono regular de {n} lados?", f"{ae}°", [f"{180-ae}°", f"{ae*2}°", f"{ae+6}°"], 60)
            elif t == "circ_c":
                r = rng.randint(2, 15)
                c = round(2 * 3.14 * r, 2)
                add(f"Usando π = 3,14, qual o comprimento de uma circunferência de raio {r} cm?", f"{fmt_num(c)} cm", [f"{fmt_num(round(3.14*r,2))} cm", f"{fmt_num(round(3.14*r*r,2))} cm", f"{fmt_num(round(c+3.14,2))} cm"], 90)
            elif t == "circ_d":
                d = rng.randrange(4, 24, 2)
                c = round(3.14 * d, 2)
                add(f"Usando π = 3,14, qual o comprimento de uma circunferência de diâmetro {d} cm?", f"{fmt_num(c)} cm", [f"{fmt_num(round(2*3.14*d,2))} cm", f"{fmt_num(round(3.14*d/2,2))} cm", f"{fmt_num(round(c+6.28,2))} cm"], 90)
            else:
                a = rng.randint(60, 120)
                b = rng.randint(50, 110)
                c = rng.randint(50, 100)
                d = 360 - a - b - c
                if d <= 20: continue
                add(f"Um quadrilátero tem ângulos {a}°, {b}° e {c}°. Quanto mede o 4º ângulo?", f"{d}°", [f"{180-d if d<180 else d-20}°", f"{d+10}°", f"{d-10}°"], 60)

    return qs[:n_total]

CAPITULOS = [
    ("L04_C12", 4, "C12", "Equações do 1º grau com uma incógnita"),
    ("L04_C13", 4, "C13", "Sistemas de equações e Inequações do 1º grau"),
    ("L04_G04", 4, "G04", "Geometria — Paralelas, Complementares e Base 60"),
    ("L05_C14", 5, "C14", "Razões e Porcentagem"),
    ("L05_C15", 5, "C15", "Proporções"),
    ("L05_C16", 5, "C16", "Grandezas e Regra de Três"),
    ("L05_C17", 5, "C17", "Porcentagem, Acréscimos, Descontos e Juros Simples"),
    ("L05_C18", 5, "C18", "Medidas: Perímetro e Áreas de Figuras Planas"),
    ("L05_G05", 5, "G05", "Geometria — Operações com Medidas de Ângulos"),
    ("L05_G06", 5, "G06", "Geometria — Triângulos e Medidas de Tempo"),
    ("L06_C18", 6, "C18", "Medidas: Volume e Capacidade"),
    ("L06_C19", 6, "C19", "Probabilidade e Estatística"),
    ("L06_C20", 6, "C20", "Gráficos e Medidas Estatísticas"),
    ("L06_G07", 6, "G07", "Geometria — Polígonos, Quadriláteros e Circunferência"),
]

if __name__ == "__main__":
    total_files = 0
    total_qs = 0
    for idx, (key, lv, code, titulo) in enumerate(CAPITULOS, 1):
        banco = gerar_banco(key, 35, seed=7400 + idx * 19)
        assert len(banco) == 35, f"{key} gerou apenas {len(banco)} questões!"
        k1, k2 = banco[:10], banco[10:35]
        f1 = f"CMAT_7EF_L{lv:02d}_{code}_K1_Sala_10q.xlsx"
        f2 = f"CMAT_7EF_L{lv:02d}_{code}_K2_Revisao_25q.xlsx"
        write_kahoot_xlsx(f1, f"[CMAT • 7EF] L{lv:02d} • {code} • K1 — {titulo} (Sala • 10q)", k1)
        write_kahoot_xlsx(f2, f"[CMAT • 7EF] L{lv:02d} • {code} • K2 — {titulo} (Revisão • 25q)", k2)
        total_files += 2
        total_qs += len(k1) + len(k2)
    print(f"Kahoots 7º Ano (L4–L6) gerados com sucesso: {total_files} arquivos .xlsx • {total_qs} questões!")
