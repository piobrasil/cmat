#!/usr/bin/env python3
"""
CMAT — Biblioteca de Mini-Diagramas SVG Matemáticos (100% Offline)
Gera um diagrama SVG exclusivo, atrativo e matematicamente rigoroso para
cada capítulo do 7º, 8º e 9º Anos.

Regras atendidas (REGRAS_CMAT.md):
- Zero recursos externos / zero fontes externas
- Assinatura discreta 'Prof. Pedro Ivo Brasil' no canto inferior direito
- Todo gráfico cartesiano traz malha fina, linhas principais, ticks e rótulos
- Curvas e interseções calculadas matematicamente ponto a ponto

Prof. Pedro Ivo Brasil
"""
from __future__ import annotations

import math

FONT = "-apple-system,Segoe UI,Helvetica,Arial,sans-serif"
WM_COLOR = "#64748b"


def _svg_wrap(w: int, h: int, aria: str, body: str, bg: str = "#ffffff", border: str = "#e2e8f0") -> str:
    return (
        f'<svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" xmlns="http://www.w3.org/2000/svg" '
        f'role="img" aria-label="{aria}">'
        f'<rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="12" fill="{bg}" stroke="{border}" stroke-width="1.4"/>'
        f"{body}"
        f'<text x="{w - 14}" y="{h - 8}" text-anchor="end" font-family="{FONT}" font-size="9.5" '
        f'font-weight="600" fill="{WM_COLOR}" opacity="0.72">Prof. Pedro Ivo Brasil</text>'
        f"</svg>"
    )


def _header(w: int, texto: str, cor: str = "#1e293b") -> str:
    return (
        f'<text x="{w / 2:.1f}" y="22" text-anchor="middle" font-family="{FONT}" '
        f'font-size="12" font-weight="800" fill="{cor}">{texto}</text>'
    )


def _cartesiano_base(
    ox: float, oy: float, w: int, h: int,
    x_min: int, x_max: int, y_min: int, y_max: int,
    sx: float, sy: float,
    x_step: int = 1, y_step: int = 1,
) -> str:
    """Malha quadriculada fina + eixos + ticks numéricos (Regra 6)."""
    parts: list[str] = []
    left = ox + x_min * sx
    right = ox + x_max * sx
    top = oy - y_max * sy
    bottom = oy - y_min * sy

    # Malha fina
    for xv in range(x_min, x_max + 1):
        px = ox + xv * sx
        cor = "#cbd5e1" if xv % 2 == 0 else "#eef2f6"
        sw = 1.0 if xv % 2 == 0 else 0.7
        parts.append(f'<line x1="{px:.1f}" y1="{top:.1f}" x2="{px:.1f}" y2="{bottom:.1f}" stroke="{cor}" stroke-width="{sw}"/>')
    for yv in range(y_min, y_max + 1):
        py = oy - yv * sy
        cor = "#cbd5e1" if yv % 2 == 0 else "#eef2f6"
        sw = 1.0 if yv % 2 == 0 else 0.7
        parts.append(f'<line x1="{left:.1f}" y1="{py:.1f}" x2="{right:.1f}" y2="{py:.1f}" stroke="{cor}" stroke-width="{sw}"/>')

    # Eixos principais com setas
    parts.append(f'<line x1="{left - 6:.1f}" y1="{oy:.1f}" x2="{right + 10:.1f}" y2="{oy:.1f}" stroke="#0f172a" stroke-width="1.9"/>')
    parts.append(f'<polygon points="{right + 16:.1f},{oy:.1f} {right + 8:.1f},{oy - 4.5:.1f} {right + 8:.1f},{oy + 4.5:.1f}" fill="#0f172a"/>')
    parts.append(f'<text x="{right + 20:.1f}" y="{oy + 4:.1f}" font-family="{FONT}" font-size="11" font-weight="800" fill="#0f172a">x</text>')

    parts.append(f'<line x1="{ox:.1f}" y1="{bottom + 6:.1f}" x2="{ox:.1f}" y2="{top - 10:.1f}" stroke="#0f172a" stroke-width="1.9"/>')
    parts.append(f'<polygon points="{ox:.1f},{top - 16:.1f} {ox - 4.5:.1f},{top - 8:.1f} {ox + 4.5:.1f},{top - 8:.1f}" fill="#0f172a"/>')
    parts.append(f'<text x="{ox + 8:.1f}" y="{top - 8:.1f}" font-family="{FONT}" font-size="11" font-weight="800" fill="#0f172a">y</text>')

    # Ticks e rótulos numéricos
    for xv in range(x_min, x_max + 1, x_step):
        if xv == 0:
            continue
        px = ox + xv * sx
        parts.append(f'<line x1="{px:.1f}" y1="{oy - 3:.1f}" x2="{px:.1f}" y2="{oy + 3:.1f}" stroke="#0f172a" stroke-width="1.2"/>')
        lbl = f"−{abs(xv)}" if xv < 0 else str(xv)
        parts.append(f'<text x="{px:.1f}" y="{oy + 14:.1f}" text-anchor="middle" font-family="{FONT}" font-size="9" font-weight="700" fill="#475569">{lbl}</text>')
    for yv in range(y_min, y_max + 1, y_step):
        if yv == 0:
            continue
        py = oy - yv * sy
        parts.append(f'<line x1="{ox - 3:.1f}" y1="{py:.1f}" x2="{ox + 3:.1f}" y2="{py:.1f}" stroke="#0f172a" stroke-width="1.2"/>')
        lbl = f"−{abs(yv)}" if yv < 0 else str(yv)
        parts.append(f'<text x="{ox - 7:.1f}" y="{py + 3:.1f}" text-anchor="end" font-family="{FONT}" font-size="9" font-weight="700" fill="#475569">{lbl}</text>')
    parts.append(f'<text x="{ox - 6:.1f}" y="{oy + 13:.1f}" text-anchor="end" font-family="{FONT}" font-size="9" font-weight="700" fill="#64748b">0</text>')
    return "".join(parts)


# =========================================================================
# DIAGRAMAS ESPECÍFICOS — 7º ANO
# =========================================================================

def svg_7_c02() -> str:
    # Operações com inteiros (I): soma na reta + regra de sinais
    b = _header(640, "Adição na reta e regra de sinais na multiplicação")
    # Reta à esquerda
    b += '<rect x="18" y="34" width="368" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<text x="202" y="52" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">−3 + 5 = +2 (ande 5 para a direita)</text>'
    b += '<line x1="36" y1="96" x2="368" y2="96" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<polygon points="374,96 364,91 364,101" fill="#0f172a"/>'
    for i, val in enumerate(range(-4, 4)):
        x = 58 + i * 42
        lbl = f"−{abs(val)}" if val < 0 else (f"+{val}" if val > 0 else "0")
        cor = "#dc2626" if val == 0 else "#334155"
        b += f'<line x1="{x}" y1="90" x2="{x}" y2="102" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<text x="{x}" y="117" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="800" fill="{cor}">{lbl}</text>'
    # Arco de -3 até +2
    b += '<path d="M 100 88 Q 205 56 306 88" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>'
    b += '<polygon points="310,90 301,82 303,92" fill="#059669"/>'
    b += '<circle cx="100" cy="96" r="5" fill="#e11d48"/><circle cx="310" cy="96" r="5.5" fill="#059669"/>'
    b += '<text x="205" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#047857">+5</text>'
    # Regra de sinais à direita
    b += '<rect x="404" y="34" width="218" height="104" rx="10" fill="#eff6ff" stroke="#93c5fd"/>'
    b += '<text x="513" y="52" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e40af">Regra de Sinais (×)</text>'
    items = [("(+) · (+) = +", "#059669", 72), ("(−) · (−) = +", "#059669", 91), ("(+) · (−) = −", "#e11d48", 110), ("(−) · (+) = −", "#e11d48", 129)]
    for txt, cor, yy in items:
        b += f'<text x="513" y="{yy}" text-anchor="middle" font-family="{FONT}" font-size="12" font-weight="900" fill="{cor}">{txt}</text>'
    return _svg_wrap(640, 152, "Adição de inteiros na reta numérica e regra de sinais da multiplicação", b)


def svg_7_c03() -> str:
    # Operações com inteiros (II): potência e raiz
    b = _header(640, "Potenciação de inteiros (par × ímpar) e radiciação em ℤ")
    cards = [
        (24, "#ecfdf5", "#6ee7b7", "#047857", "Expoente PAR", "(−2)⁴ = +16", "Resultado sempre +", "Cuidado: −2⁴ = −16"),
        (228, "#fff1f2", "#fda4af", "#be123c", "Expoente ÍMPAR", "(−2)³ = −8", "Mantém o sinal da base", "(+2)³ = +8"),
        (432, "#f5f3ff", "#c4b5fd", "#6d28d9", "Raiz Quadrada em ℤ", "√25 = 5", "√−25 ∉ ℤ", "Não há inteiro² = −25"),
    ]
    for x, bg, br, fg, tit, expr, nota1, nota2 in cards:
        b += f'<rect x="{x}" y="38" width="184" height="96" rx="10" fill="{bg}" stroke="{br}" stroke-width="1.6"/>'
        b += f'<text x="{x + 92}" y="58" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="800" fill="{fg}">{tit}</text>'
        b += f'<text x="{x + 92}" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#0f172a">{expr}</text>'
        b += f'<text x="{x + 92}" y="106" text-anchor="middle" font-family="{FONT}" font-size="10" font-weight="700" fill="{fg}">{nota1}</text>'
        b += f'<text x="{x + 92}" y="122" text-anchor="middle" font-family="{FONT}" font-size="9.5" font-weight="600" fill="#475569">{nota2}</text>'
    return _svg_wrap(640, 152, "Regras de sinais na potenciação e radiciação em Z", b)


def svg_7_c04() -> str:
    # Expressões, múltiplos e divisores
    b = _header(640, "Ordem das operações e família de múltiplos/divisores")
    etapas = [
        (24, "#2563eb", "1º Símbolos", "( ) → [ ] → { }"),
        (174, "#7c3aed", "2º Potência/Raiz", "aⁿ  e  √a"),
        (324, "#059669", "3º Mult./Divisão", "× e ÷ (esq. → dir.)"),
        (474, "#d97706", "4º Soma/Subtr.", "+ e − (esq. → dir.)"),
    ]
    for i, (x, cor, t1, t2) in enumerate(etapas):
        b += f'<rect x="{x}" y="40" width="142" height="58" rx="10" fill="{cor}" opacity="0.12" stroke="{cor}" stroke-width="1.8"/>'
        b += f'<text x="{x + 71}" y="62" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="900" fill="{cor}">{t1}</text>'
        b += f'<text x="{x + 71}" y="82" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="700" fill="#1e293b">{t2}</text>'
        if i < 3:
            b += f'<polygon points="{x + 150},69 {x + 143},64 {x + 143},74" fill="#64748b"/>'
    # Faixa inferior: Múltiplos e Divisores
    b += '<rect x="24" y="110" width="592" height="34" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>'
    b += '<text x="320" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#0f172a">M(6) = {0, 6, 12, 18, 24, …}  •  D(12) = {1, 2, 3, 4, 6, 12}</text>'
    return _svg_wrap(640, 160, "Hierarquia das operações e múltiplos e divisores", b)


def svg_7_c05() -> str:
    # MMC e MDC
    b = _header(640, "Decomposição simultânea em primos: MMC(12, 18) e MDC(12, 18)")
    b += '<rect x="28" y="36" width="248" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<line x1="176" y1="46" x2="176" y2="140" stroke="#334155" stroke-width="2"/>'
    rows = [("12 , 18", "2 ★", "#059669"), ("6 , 9", "2", "#475569"), ("3 , 9", "3 ★", "#059669"), ("1 , 3", "3", "#475569"), ("1 , 1", "", "#64748b")]
    for i, (esq, dir_t, cor) in enumerate(rows):
        yy = 62 + i * 18
        b += f'<text x="162" y="{yy}" text-anchor="end" font-family="ui-monospace,monospace" font-size="12.5" font-weight="800" fill="#0f172a">{esq}</text>'
        b += f'<text x="192" y="{yy}" font-family="ui-monospace,monospace" font-size="12.5" font-weight="900" fill="{cor}">{dir_t}</text>'
    # Cards resultado
    b += '<rect x="304" y="36" width="308" height="52" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="458" y="57" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">MMC(12, 18) = todos os fatores</text>'
    b += '<text x="458" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">2 × 2 × 3 × 3 = 36</text>'
    b += '<rect x="304" y="98" width="308" height="52" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>'
    b += '<text x="458" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">MDC(12, 18) = fatores ★ (dividem ambos)</text>'
    b += '<text x="458" y="138" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">2 × 3 = 6</text>'
    return _svg_wrap(640, 166, "Cálculo de MMC e MDC por fatoração simultânea", b)


def svg_7_g01() -> str:
    # Simetria axial
    b = _header(600, "Simetria Axial (Reflexão): mesma distância até o eixo")
    b += '<line x1="300" y1="34" x2="300" y2="144" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4"/>'
    b += '<text x="300" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#be123c">eixo de simetria</text>'
    # Triângulo esquerdo e espelhado
    b += '<polygon points="150,126 235,54 252,126" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.2" opacity="0.9"/>'
    b += '<polygon points="450,126 365,54 348,126" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.2" opacity="0.9"/>'
    # Linhas de distância
    b += '<line x1="235" y1="54" x2="365" y2="54" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>'
    b += '<circle cx="235" cy="54" r="4" fill="#1d4ed8"/><text x="220" y="50" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">P</text>'
    b += '<circle cx="365" cy="54" r="4" fill="#6d28d9"/><text x="374" y="50" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">P\'</text>'
    b += '<text x="267" y="48" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#047857">d</text>'
    b += '<text x="333" y="48" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#047857">d</text>'
    b += '<rect x="292" y="54" width="8" height="8" fill="none" stroke="#e11d48" stroke-width="1.2"/>'
    b += '<text x="108" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#334155">Original</text>'
    b += '<text x="492" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#334155">Imagem</text>'
    return _svg_wrap(600, 170, "Simetria axial com pontos P e P' equidistantes do eixo", b)


def svg_7_c06() -> str:
    # Frações equivalentes e decimal
    b = _header(620, "Números Racionais (ℚ): frações equivalentes e forma decimal")
    # Barra 1: 3/4
    b += '<text x="42" y="62" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#1d4ed8">3/4</text>'
    for i in range(4):
        fill = "#3b82f6" if i < 3 else "#f1f5f9"
        b += f'<rect x="{90 + i * 100}" y="42" width="98" height="32" rx="4" fill="{fill}" stroke="#1d4ed8" stroke-width="1.4"/>'
    # Barra 2: 6/8
    b += '<text x="42" y="110" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#6d28d9">6/8</text>'
    for i in range(8):
        fill = "#8b5cf6" if i < 6 else "#f1f5f9"
        b += f'<rect x="{90 + i * 50}" y="90" width="48" height="32" rx="4" fill="{fill}" stroke="#6d28d9" stroke-width="1.4"/>'
    b += '<rect x="506" y="42" width="92" height="80" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>'
    b += '<text x="552" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#047857">= 0,75</text>'
    b += '<text x="552" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#047857">= 75%</text>'
    b += '<text x="290" y="146" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Mesma parte do todo → representam o mesmo número racional</text>'
    return _svg_wrap(620, 162, "Frações equivalentes 3/4 = 6/8 = 0,75 = 75%", b)


def svg_7_c07() -> str:
    # Soma de frações com denominadores diferentes
    b = _header(640, "Adição de frações: igualando denominadores pelo MMC")
    # 1/2 = 3/6
    for i in range(6):
        fill = "#3b82f6" if i < 3 else "#f1f5f9"
        b += f'<rect x="{34 + i * 24}" y="52" width="22" height="36" rx="3" fill="{fill}" stroke="#1d4ed8"/>'
    b += '<text x="106" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1/2 = 3/6</text>'
    b += '<text x="200" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="#0f172a">+</text>'
    # 1/3 = 2/6
    for i in range(6):
        fill = "#10b981" if i < 2 else "#f1f5f9"
        b += f'<rect x="{224 + i * 24}" y="52" width="22" height="36" rx="3" fill="{fill}" stroke="#047857"/>'
    b += '<text x="296" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#047857">1/3 = 2/6</text>'
    b += '<text x="394" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="#0f172a">=</text>'
    # 5/6
    for i in range(6):
        fill = "#3b82f6" if i < 3 else ("#10b981" if i < 5 else "#f1f5f9")
        b += f'<rect x="{420 + i * 28}" y="52" width="26" height="36" rx="3" fill="{fill}" stroke="#334155"/>'
    b += '<text x="504" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#0f172a">5/6</text>'
    b += '<text x="320" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b91c1c">Nunca some denominadores diferentes diretamente! Use MMC(2, 3) = 6.</text>'
    return _svg_wrap(640, 156, "Adição visual de 1/2 + 1/3 = 3/6 + 2/6 = 5/6", b)


def svg_7_c08() -> str:
    # Multiplicação e divisão de frações
    b = _header(640, "Multiplicação como área e divisão pelo inverso")
    # Grade 2x3 para 1/2 x 2/3 = 2/6 = 1/3
    for r in range(2):
        for c in range(3):
            fill = "#7c3aed" if (r == 0 and c < 2) else ("#bfdbfe" if r == 0 else ("#d1fae5" if c < 2 else "#f8fafc"))
            op = "0.85" if (r == 0 and c < 2) else "0.7"
            b += f'<rect x="{64 + c * 62}" y="{46 + r * 42}" width="60" height="40" rx="4" fill="{fill}" opacity="{op}" stroke="#334155" stroke-width="1.3"/>'
    b += '<text x="157" y="146" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#5b21b6">1/2 × 2/3 = 2/6 = 1/3</text>'
    # Divisão
    b += '<rect x="316" y="46" width="292" height="84" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>'
    b += '<text x="462" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#92400e">Divisão de frações</text>'
    b += '<text x="462" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="800" fill="#0f172a">a/b ÷ c/d = a/b × d/c</text>'
    b += '<text x="462" y="117" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b45309">Repete a 1ª e multiplica pelo inverso da 2ª!</text>'
    return _svg_wrap(640, 162, "Multiplicação e divisão de frações", b)


def svg_7_c09() -> str:
    # Potência e raiz de racionais
    b = _header(620, "Potenciação e radiciação de frações")
    b += '<rect x="28" y="38" width="268" height="96" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="162" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">Eleva em cima e embaixo</text>'
    b += '<text x="162" y="90" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="800" fill="#0f172a">(2/3)² = 2²/3² = 4/9</text>'
    b += '<text x="162" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Com expoente 0: (a/b)⁰ = 1 (a ≠ 0)</text>'
    b += '<rect x="324" y="38" width="268" height="96" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>'
    b += '<text x="458" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">Extrai a raiz dos dois termos</text>'
    b += '<text x="458" y="90" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="800" fill="#0f172a">√(9/16) = √9/√16 = 3/4</text>'
    b += '<text x="458" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Atenção: √(0,25) = 0,5 (e não 0,05!)</text>'
    return _svg_wrap(620, 152, "Potenciação e radiciação de frações e decimais", b)


def svg_7_g02() -> str:
    # Translação, Reflexão e Rotação
    b = _header(640, "Transformações Geométricas: formas e medidas se mantêm")
    panels = [
        (24, "Translação (desliza)", "#2563eb", "#eff6ff",
         '<polygon points="48,116 74,64 100,116" fill="#93c5fd" stroke="#2563eb" stroke-width="1.8"/>'
         '<line x1="88" y1="88" x2="128" y2="88" stroke="#1d4ed8" stroke-width="2"/><polygon points="134,88 125,83 125,93" fill="#1d4ed8"/>'
         '<polygon points="128,116 154,64 180,116" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8" opacity="0.88"/>'),
        (228, "Reflexão (espelha)", "#e11d48", "#fff1f2",
         '<line x1="320" y1="54" x2="320" y2="126" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>'
         '<polygon points="256,118 296,68 304,118" fill="#fda4af" stroke="#e11d48" stroke-width="1.8"/>'
         '<polygon points="384,118 344,68 336,118" fill="#e11d48" stroke="#9f1239" stroke-width="1.8" opacity="0.88"/>'),
        (432, "Rotação (gira 90°)", "#059669", "#ecfdf5",
         '<circle cx="524" cy="112" r="3.5" fill="#0f172a"/>'
         '<polygon points="524,112 524,62 552,112" fill="#6ee7b7" stroke="#059669" stroke-width="1.8"/>'
         '<polygon points="524,112 574,112 524,84" fill="#059669" stroke="#065f46" stroke-width="1.8" opacity="0.72"/>'
         '<path d="M 526 60 Q 560 66 574 102" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="3 3"/>'),
    ]
    for x, tit, cor, bg, inner in panels:
        b += f'<rect x="{x}" y="38" width="184" height="104" rx="10" fill="{bg}" stroke="{cor}" stroke-width="1.4"/>'
        b += f'<text x="{x + 92}" y="54" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="800" fill="{cor}">{tit}</text>'
        b += inner
    return _svg_wrap(640, 158, "Translação, reflexão e rotação de triângulos", b)


def svg_7_c10() -> str:
    # Decimais: vírgula embaixo de vírgula
    b = _header(620, "Operações com Decimais: vírgula alinhada e casas decimais")
    b += '<rect x="34" y="38" width="252" height="108" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<text x="160" y="57" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">Soma / Subtração</text>'
    b += '<line x1="158" y1="64" x2="158" y2="134" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 3"/>'
    b += '<text x="196" y="82" text-anchor="end" font-family="ui-monospace,monospace" font-size="16" font-weight="800" fill="#0f172a">12,45</text>'
    b += '<text x="196" y="102" text-anchor="end" font-family="ui-monospace,monospace" font-size="16" font-weight="800" fill="#0f172a">+  3,80</text>'
    b += '<line x1="88" y1="110" x2="206" y2="110" stroke="#0f172a" stroke-width="2"/>'
    b += '<text x="196" y="130" text-anchor="end" font-family="ui-monospace,monospace" font-size="16" font-weight="900" fill="#059669">16,25</text>'
    b += '<rect x="314" y="38" width="272" height="108" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>'
    b += '<text x="450" y="57" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">Multiplicação</text>'
    b += '<text x="450" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="800" fill="#0f172a">1,2 × 0,4 = 0,48</text>'
    b += '<text x="450" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#5b21b6">1 casa + 1 casa = 2 casas decimais</text>'
    b += '<text x="450" y="128" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">Na divisão: iguale casas e corte as vírgulas</text>'
    return _svg_wrap(620, 162, "Alinhamento da vírgula em decimais e casas na multiplicação", b)


def svg_7_c11() -> str:
    # Máquina algébrica
    b = _header(620, "Da linguagem comum à expressão algébrica")
    b += '<rect x="32" y="54" width="128" height="60" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>'
    b += '<text x="96" y="80" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">Entrada</text>'
    b += '<text x="96" y="100" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#0f172a">x = 5</text>'
    b += '<polygon points="184,84 166,76 166,92" fill="#2563eb"/>'
    b += '<rect x="192" y="42" width="236" height="84" rx="14" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>'
    b += '<text x="310" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#93c5fd">O DOBRO MAIS TRÊS</text>'
    b += '<text x="310" y="100" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="900" fill="#ffffff">2x + 3</text>'
    b += '<polygon points="454,84 436,76 436,92" fill="#059669"/>'
    b += '<rect x="460" y="54" width="128" height="60" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>'
    b += '<text x="524" y="80" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">Valor numérico</text>'
    b += '<text x="524" y="100" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#065f46">2·5 + 3 = 13</text>'
    b += '<text x="310" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Variável representa um número desconhecido ou que pode variar</text>'
    return _svg_wrap(620, 174, "Máquina algébrica transformando x = 5 em 2x + 3 = 13", b)


def svg_7_g03() -> str:
    # Ângulos: agudo, reto, obtuso, raso
    b = _header(640, "Classificação dos ângulos pela abertura em graus")
    items = [
        (30, "Agudo", "0° &lt; α &lt; 90°", "#059669", "M 66,104 L 138,104 M 66,104 L 116,58", "M 92,104 A 26,26 0 0 0 85,87"),
        (184, "Reto", "α = 90°", "#2563eb", "M 222,104 L 294,104 M 222,104 L 222,48", "M 238,104 L 238,88 L 222,88"),
        (338, "Obtuso", "90° &lt; α &lt; 180°", "#d97706", "M 412,104 L 468,104 M 412,104 L 368,62", "M 434,104 A 22,22 0 0 0 396,88"),
        (492, "Raso", "α = 180°", "#7c3aed", "M 508,104 L 604,104", "M 580,104 A 24,24 0 0 0 532,104"),
    ]
    for x, nome, faixa, cor, lines, arc in items:
        b += f'<rect x="{x}" y="38" width="122" height="104" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.5"/>'
        b += f'<path d="{lines}" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>'
        b += f'<path d="{arc}" fill="none" stroke="{cor}" stroke-width="2.2"/>'
        b += f'<text x="{x + 61}" y="122" text-anchor="middle" font-family="{FONT}" font-size="11.5" font-weight="900" fill="{cor}">{nome}</text>'
        b += f'<text x="{x + 61}" y="135" text-anchor="middle" font-family="{FONT}" font-size="9.5" font-weight="700" fill="#475569">{faixa}</text>'
    return _svg_wrap(640, 158, "Ângulos agudo, reto, obtuso e raso", b)


def svg_7_c12() -> str:
    # Balança da equação do 1º grau
    b = _header(620, "Equação do 1º grau como uma balança em equilíbrio")
    # Base e travessão
    b += '<polygon points="310,102 288,142 332,142" fill="#334155"/>'
    b += '<line x1="120" y1="98" x2="500" y2="98" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>'
    # Prato esquerdo: 2x + 3
    b += '<rect x="108" y="64" width="44" height="30" rx="6" fill="#2563eb"/><text x="130" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#fff">x</text>'
    b += '<rect x="156" y="64" width="44" height="30" rx="6" fill="#2563eb"/><text x="178" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#fff">x</text>'
    b += '<rect x="206" y="70" width="38" height="24" rx="5" fill="#f59e0b"/><text x="225" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#fff">+3</text>'
    # Prato direito: 11
    b += '<rect x="412" y="64" width="84" height="30" rx="6" fill="#059669"/><text x="454" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#fff">11</text>'
    b += '<text x="310" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="900" fill="#0f172a">2x + 3 = 11</text>'
    b += '<text x="310" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">Tire 3 dos dois lados → 2x = 8  •  Divida por 2 → x = 4</text>'
    return _svg_wrap(620, 170, "Balança em equilíbrio representando 2x + 3 = 11 e x = 4", b)


def svg_7_c13() -> str:
    # Sistemas de inequações — interseção de intervalos
    b = _header(640, "Sistema de Inequações: a solução é a interseção (∩)")
    labels = [
        (56, "x > −1", "#2563eb", 220, 560, False, True),
        (94, "x ≤ 3", "#059669", 100, 440, True, False),
        (134, "−1 &lt; x ≤ 3", "#7c3aed", 220, 440, False, True),
    ]
    for yy, txt, cor, x1, x2, fech_esq, fech_dir in labels:
        b += f'<text x="34" y="{yy + 4}" font-family="Georgia,serif" font-size="12" font-weight="800" fill="{cor}">{txt}</text>'
        b += f'<line x1="115" y1="{yy}" x2="575" y2="{yy}" stroke="#cbd5e1" stroke-width="2"/>'
        b += f'<line x1="{max(x1,115)}" y1="{yy}" x2="{min(x2,575)}" y2="{yy}" stroke="{cor}" stroke-width="5.5" stroke-linecap="round"/>'
        if x1 >= 115:
            b += f'<circle cx="{x1}" cy="{yy}" r="5.5" fill="{cor if fech_esq else "#fff"}" stroke="{cor}" stroke-width="2.2"/>'
        if x2 <= 575:
            b += f'<circle cx="{x2}" cy="{yy}" r="5.5" fill="{cor if fech_dir else "#fff"}" stroke="{cor}" stroke-width="2.2"/>'
    # Guias verticais
    b += '<line x1="220" y1="42" x2="220" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/>'
    b += '<line x1="440" y1="42" x2="440" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/>'
    b += '<text x="220" y="158" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">−1 (aberta)</text>'
    b += '<text x="440" y="158" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">3 (fechada)</text>'
    return _svg_wrap(640, 172, "Interseção de intervalos para sistema de inequações", b)


def svg_7_g04() -> str:
    # Bissetriz + base sexagesimal
    b = _header(620, "Bissetriz de um ângulo e sistema sexagesimal (graus)")
    # Bissetriz
    b += '<line x1="70" y1="126" x2="240" y2="126" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<line x1="70" y1="126" x2="188" y2="44" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<line x1="70" y1="126" x2="228" y2="76" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>'
    b += '<path d="M 122,126 A 52,52 0 0 0 112,96" fill="none" stroke="#2563eb" stroke-width="2"/>'
    b += '<text x="152" y="114" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#2563eb">α/2</text>'
    b += '<text x="142" y="88" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#2563eb">α/2</text>'
    b += '<text x="235" y="74" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#be123c">bissetriz</text>'
    # Base 60
    b += '<rect x="312" y="42" width="280" height="96" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="452" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">Base 60 (sexagesimal)</text>'
    b += '<text x="452" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="800" fill="#0f172a">1° = 60′  •  1′ = 60″</text>'
    b += '<text x="452" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">1° = 3.600″  (grau → minuto → segundo)</text>'
    return _svg_wrap(620, 156, "Bissetriz dividindo o ângulo ao meio e conversão sexagesimal", b)


def svg_7_c14() -> str:
    # Razões e porcentagem
    b = _header(620, "Porcentagem: parte sobre o todo de 100")
    cores = [("#2563eb", "25%"), ("#3b82f6", "50%"), ("#60a5fa", "75%"), ("#e2e8f0", "100%")]
    for i, (cor, pct) in enumerate(cores):
        x = 60 + i * 125
        b += f'<rect x="{x}" y="52" width="122" height="44" rx="6" fill="{cor}" stroke="#1d4ed8" stroke-width="1.4"/>'
        tc = "#ffffff" if i < 2 else "#0f172a"
        b += f'<text x="{x + 61}" y="79" text-anchor="middle" font-family="' + FONT + f'" font-size="14" font-weight="900" fill="{tc}">{pct}</text>'
    b += '<text x="310" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">75% = 75/100 = 3/4 = 0,75</text>'
    b += '<text x="310" y="144" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">10% = 0,10 (dividir por 10)  •  50% = 1/2  •  25% = 1/4</text>'
    return _svg_wrap(620, 160, "Barra de porcentagem 25%, 50%, 75% e 100%", b)


def svg_7_c15() -> str:
    # Proporções — propriedade fundamental
    b = _header(620, "Proporção: produto dos meios = produto dos extremos")
    b += '<rect x="130" y="42" width="360" height="84" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<text x="218" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="900" fill="#2563eb">2</text>'
    b += '<line x1="194" y1="84" x2="242" y2="84" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<text x="218" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="900" fill="#d97706">5</text>'
    b += '<text x="310" y="90" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="#0f172a">=</text>'
    b += '<text x="402" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="900" fill="#d97706">6</text>'
    b += '<line x1="378" y1="84" x2="426" y2="84" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<text x="402" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="900" fill="#2563eb">15</text>'
    b += '<line x1="234" y1="70" x2="386" y2="102" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>'
    b += '<line x1="234" y1="102" x2="386" y2="70" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>'
    b += '<text x="310" y="148" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">2 × 15 = 30   e   5 × 6 = 30  (a·d = b·c)</text>'
    return _svg_wrap(620, 166, "Multiplicação cruzada na proporção 2/5 = 6/15", b)


def svg_7_c16() -> str:
    # Regra de três direta vs inversa
    b = _header(620, "Grandezas diretamente (↑↑) × inversamente proporcionais (↑↓)")
    b += '<rect x="28" y="38" width="268" height="104" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>'
    b += '<text x="162" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#047857">DIRETAMENTE (↑ ↑)</text>'
    b += '<text x="162" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#0f172a">Dobrou uma → Dobra a outra</text>'
    b += '<text x="162" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#065f46">Ex.: tempo e distância</text>'
    b += '<text x="162" y="126" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#047857">multiplica cruzado (×)</text>'
    b += '<rect x="324" y="38" width="268" height="104" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="1.6"/>'
    b += '<text x="458" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#be123c">INVERSAMENTE (↑ ↓)</text>'
    b += '<text x="458" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#0f172a">Dobrou uma → Cai pela metade</text>'
    b += '<text x="458" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#9f1239">Ex.: velocidade e tempo</text>'
    b += '<text x="458" y="126" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#be123c">multiplica reto (=)</text>'
    return _svg_wrap(620, 158, "Comparação entre grandezas direta e inversamente proporcionais", b)


def svg_7_c17() -> str:
    # Juros simples
    b = _header(620, "Juros Simples: crescimento constante no tempo")
    b += '<line x1="72" y1="88" x2="548" y2="88" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<polygon points="558,88 544,82 544,94" fill="#0f172a"/>'
    for i, (lbl, val, cor) in enumerate([("t = 0", "C", "#2563eb"), ("t = 1", "C + J₁", "#0891b2"), ("t = 2", "C + 2J₁", "#059669"), ("t = 3", "M = C + J", "#7c3aed")]):
        x = 110 + i * 130
        b += f'<circle cx="{x}" cy="88" r="8" fill="{cor}"/>'
        b += f'<text x="{x}" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="{cor}">{val}</text>'
        b += f'<text x="{x}" y="110" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="700" fill="#475569">{lbl}</text>'
    b += '<text x="310" y="142" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">J = C · i · t    •    M = C + J</text>'
    return _svg_wrap(620, 160, "Linha do tempo de juros simples e montante", b)


def svg_7_c18() -> str:
    # Perímetro 1D, Área 2D, Volume 3D
    b = _header(640, "Dimensões da Medida: Perímetro (1D), Área (2D) e Volume (3D)")
    # 1D
    b += '<rect x="34" y="48" width="160" height="72" rx="8" fill="none" stroke="#2563eb" stroke-width="3.2"/>'
    b += '<text x="114" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">Perímetro (cm, m)</text>'
    b += '<text x="114" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">contorno (1D)</text>'
    # 2D
    b += '<rect x="240" y="48" width="160" height="72" rx="8" fill="#6ee7b7" stroke="#059669" stroke-width="2.4"/>'
    b += '<text x="320" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#065f46">Área (cm², m²)</text>'
    b += '<text x="320" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">superfície (2D)</text>'
    # 3D cubo
    b += '<polygon points="482,70 536,70 536,118 482,118" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.8"/>'
    b += '<polygon points="482,70 508,48 562,48 536,70" fill="#ddd6fe" stroke="#6d28d9" stroke-width="1.8"/>'
    b += '<polygon points="536,70 562,48 562,96 536,118" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.8"/>'
    b += '<text x="522" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#5b21b6">Volume (3D) • 1 dm³ = 1 L</text>'
    return _svg_wrap(640, 158, "Comparação entre perímetro, área e volume", b)


def svg_7_g05() -> str:
    # Operações com ângulos e tempo
    b = _header(620, "Agrupamento de 60 em 60: ângulos e medidas de tempo")
    b += '<rect x="30" y="42" width="268" height="94" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="164" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#1d4ed8">Ângulos</text>'
    b += '<text x="164" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#0f172a">35° 45′ + 20° 30′ = 55° 75′</text>'
    b += '<text x="164" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#059669">→ 56° 15′ (75′ = 1° + 15′)</text>'
    b += '<rect x="322" y="42" width="268" height="94" rx="12" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>'
    b += '<text x="456" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#b45309">Tempo</text>'
    b += '<text x="456" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#0f172a">1 h = 60 min • 1 min = 60 s</text>'
    b += '<text x="456" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#92400e">95 min = 1 h 35 min</text>'
    return _svg_wrap(620, 154, "Operações na base 60 para ângulos e tempo", b)


def svg_7_g06() -> str:
    # Classificação de triângulos + soma 180°
    b = _header(640, "Triângulos: classificação pelos lados e soma dos ângulos = 180°")
    tris = [
        (30, "Equilátero", "3 lados iguais (60°)", "#2563eb", "105,46 58,122 152,122"),
        (232, "Isósceles", "2 lados iguais", "#059669", "316,46 272,122 360,122"),
        (434, "Escaleno", "3 lados diferentes", "#d97706", "492,50 456,122 590,122"),
    ]
    for x, nome, sub, cor, pts in tris:
        b += f'<rect x="{x}" y="36" width="176" height="114" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.4"/>'
        b += f'<polygon points="{pts}" fill="{cor}" opacity="0.18" stroke="{cor}" stroke-width="2.2"/>'
        b += f'<text x="{x + 88}" y="137" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="900" fill="{cor}">{nome}</text>'
        b += f'<text x="{x + 88}" y="148" text-anchor="middle" font-family="{FONT}" font-size="9" font-weight="700" fill="#475569">{sub}</text>'
    return _svg_wrap(640, 166, "Triângulos equilátero, isósceles e escaleno", b)


def svg_7_c19() -> str:
    # Probabilidade e Estatística
    b = _header(620, "Probabilidade: casos favoráveis sobre casos possíveis")
    # Dado estilizado
    b += '<rect x="52" y="48" width="76" height="76" rx="14" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.4"/>'
    for cx, cy in [(72, 68), (108, 68), (90, 86), (72, 104), (108, 104)]:
        b += f'<circle cx="{cx}" cy="{cy}" r="5.5" fill="#1d4ed8"/>'
    b += '<text x="90" y="144" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">Dado: 6 faces</text>'
    b += '<rect x="164" y="48" width="420" height="76" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="374" y="74" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="900" fill="#0f172a">P(E) = nº favoráveis / nº possíveis</text>'
    b += '<text x="374" y="100" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#047857">Ex.: sair par = 3/6 = 1/2 = 50%</text>'
    b += '<text x="374" y="144" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">0 ≤ P(E) ≤ 1  (0% = impossível  •  100% = certo)</text>'
    return _svg_wrap(620, 172, "Probabilidade com dado de 6 faces", b)


def svg_7_c20() -> str:
    # Análise gráfica e média
    b = _header(620, "Gráfico de barras e linha da média aritmética")
    vals = [("A", 4, "#3b82f6"), ("B", 8, "#2563eb"), ("C", 5, "#60a5fa"), ("D", 7, "#059669")]
    b += '<line x1="90" y1="128" x2="400" y2="128" stroke="#0f172a" stroke-width="2"/>'
    b += '<line x1="90" y1="40" x2="90" y2="128" stroke="#0f172a" stroke-width="2"/>'
    for i, (lbl, v, cor) in enumerate(vals):
        bh = v * 9.5
        bx = 118 + i * 68
        by = 128 - bh
        b += f'<rect x="{bx}" y="{by:.1f}" width="44" height="{bh:.1f}" rx="4" fill="{cor}"/>'
        b += f'<text x="{bx + 22}" y="{by - 5:.1f}" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="900" fill="#0f172a">{v}</text>'
        b += f'<text x="{bx + 22}" y="143" text-anchor="middle" font-family="' + FONT + f'" font-size="11" font-weight="800" fill="#334155">{lbl}</text>'
    # Linha da média = (4+8+5+7)/4 = 6
    ym = 128 - 6 * 9.5
    b += f'<line x1="90" y1="{ym:.1f}" x2="400" y2="{ym:.1f}" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="6 4"/>'
    b += f'<text x="412" y="{ym + 4:.1f}" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#be123c">Média = 6</text>'
    b += '<text x="506" y="100" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#0f172a">(4+8+5+7) ÷ 4 = 6</text>'
    b += '<text x="506" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">Mediana = 6 • Amplitude = 4</text>'
    return _svg_wrap(620, 160, "Gráfico de barras com média igual a 6", b)


def svg_7_g07() -> str:
    # Quadriláteros, polígonos e circunferência
    b = _header(640, "Quadriláteros notáveis, polígonos e circunferência")
    b += '<polygon points="44,116 74,56 144,56 174,116" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>'
    b += '<text x="109" y="135" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#b45309">Trapézio</text>'
    b += '<polygon points="200,116 226,56 320,56 294,116" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'
    b += '<text x="260" y="135" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#1d4ed8">Paralelogramo</text>'
    b += '<polygon points="354,86 392,50 430,86 392,122" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>'
    b += '<text x="392" y="135" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#6d28d9">Losango</text>'
    # Circunferência
    b += '<circle cx="534" cy="86" r="38" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>'
    b += '<line x1="534" y1="86" x2="572" y2="86" stroke="#e11d48" stroke-width="2"/>'
    b += '<circle cx="534" cy="86" r="3.5" fill="#0f172a"/>'
    b += '<text x="553" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="900" fill="#be123c">r</text>'
    b += '<text x="534" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#047857">Circunferência (d = 2r)</text>'
    return _svg_wrap(640, 156, "Trapézio, paralelogramo, losango e circunferência", b)


# =========================================================================
# DIAGRAMAS ESPECÍFICOS — 8º ANO
# =========================================================================

def svg_8_c01() -> str:
    # Elementos da geometria: retas coplanares e bissetriz
    b = _header(640, "Posição relativa de duas retas coplanares e mediatriz")
    panels = [
        (24, "Paralelas (r // s)", "#2563eb",
         '<line x1="48" y1="74" x2="178" y2="74" stroke="#2563eb" stroke-width="2.4"/>'
         '<line x1="48" y1="106" x2="178" y2="106" stroke="#2563eb" stroke-width="2.4"/>'
         '<text x="113" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">r ∩ s = ∅</text>'),
        (228, "Concorrentes", "#d97706",
         '<line x1="252" y1="62" x2="386" y2="112" stroke="#d97706" stroke-width="2.4"/>'
         '<line x1="252" y1="114" x2="386" y2="62" stroke="#0f172a" stroke-width="2.2"/>'
         '<circle cx="320" cy="88" r="4" fill="#dc2626"/>'
         '<text x="320" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">1 ponto em comum</text>'),
        (432, "Perpendiculares (⊥)", "#059669",
         '<line x1="464" y1="98" x2="584" y2="98" stroke="#059669" stroke-width="2.4"/>'
         '<line x1="524" y1="54" x2="524" y2="118" stroke="#059669" stroke-width="2.4"/>'
         '<rect x="524" y="86" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.5"/>'
         '<text x="524" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">formam 90°</text>'),
    ]
    for x, tit, cor, inner in panels:
        b += f'<rect x="{x}" y="38" width="184" height="104" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.4"/>'
        b += f'<text x="{x + 92}" y="54" text-anchor="middle" font-family="{FONT}" font-size="10.5" font-weight="800" fill="{cor}">{tit}</text>'
        b += inner
    return _svg_wrap(640, 158, "Retas paralelas, concorrentes e perpendiculares", b)


def svg_8_c02() -> str:
    # Diagrama de Venn N ⊂ Z ⊂ Q
    b = _header(620, "Inclusão dos conjuntos: ℕ ⊂ ℤ ⊂ ℚ")
    b += '<ellipse cx="260" cy="96" rx="205" ry="56" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>'
    b += '<ellipse cx="215" cy="96" rx="128" ry="42" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>'
    b += '<ellipse cx="170" cy="96" rx="64" ry="28" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>'
    b += '<text x="170" y="94" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#047857">ℕ</text>'
    b += '<text x="170" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#065f46">0, 1, 2, 5</text>'
    b += '<text x="292" y="94" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#6d28d9">ℤ</text>'
    b += '<text x="292" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#5b21b6">−1, −4</text>'
    b += '<text x="410" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#1d4ed8">ℚ</text>'
    b += '<text x="410" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#1e40af">1/2 • 0,4 • 0,333…</text>'
    b += '<text x="536" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#0f172a">Todo racional</text>'
    b += '<text x="536" y="105" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#2563eb">= a/b (b ≠ 0)</text>'
    return _svg_wrap(620, 166, "Diagrama de Venn N contido em Z contido em Q", b)


def svg_8_c03() -> str:
    # Irracionais: diagonal √2 e π
    b = _header(620, "Números Irracionais: decimais infinitos não periódicos")
    # Quadrado unitário
    b += '<rect x="64" y="48" width="84" height="84" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'
    b += '<line x1="64" y1="132" x2="148" y2="48" stroke="#e11d48" stroke-width="2.6"/>'
    b += '<text x="106" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">1</text>'
    b += '<text x="52" y="94" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">1</text>'
    b += '<text x="114" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#be123c" transform="rotate(-45 114 82)">√2</text>'
    # Cards exemplos
    ex = [
        (206, "√2 ≈ 1,414213…", "diagonal do quadrado 1×1", "#e11d48"),
        (206, "π ≈ 3,141592…", "razão C / d na circunferência", "#7c3aed"),
        (414, "√3 ≈ 1,732050…", "não vira fração a/b", "#059669"),
        (414, "ℚ ∩ I = ∅", "nenhum número é ambos", "#2563eb"),
    ]
    for i, (x, t1, t2, cor) in enumerate(ex):
        y = 46 if i % 2 == 0 else 98
        b += f'<rect x="{x}" y="{y}" width="188" height="42" rx="9" fill="#f8fafc" stroke="{cor}" stroke-width="1.5"/>'
        b += f'<text x="{x + 94}" y="{y + 18}" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="900" fill="{cor}">{t1}</text>'
        b += f'<text x="{x + 94}" y="{y + 33}" text-anchor="middle" font-family="' + FONT + f'" font-size="9.5" font-weight="700" fill="#475569">{t2}</text>'
    return _svg_wrap(620, 160, "Diagonal raiz de 2 e exemplos de números irracionais", b)


def svg_8_c04() -> str:
    # Números reais R = Q ∪ I
    b = _header(620, "Conjunto dos Números Reais: ℝ = ℚ ∪ I")
    b += '<rect x="34" y="38" width="552" height="110" rx="16" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<text x="52" y="58" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">ℝ</text>'
    b += '<rect x="58" y="64" width="320" height="72" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>'
    b += '<text x="74" y="84" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#1d4ed8">ℚ  (ℕ ⊂ ℤ ⊂ ℚ)</text>'
    b += '<text x="218" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#1e3a8a">0 • 5 • −3 • 2/5 • 0,75 • 0,333…</text>'
    b += '<text x="218" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">Todos podem ser escritos como a/b</text>'
    b += '<rect x="392" y="64" width="176" height="72" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>'
    b += '<text x="480" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#be123c">I (Irracionais)</text>'
    b += '<text x="480" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#9f1239">√2 • √3 • π</text>'
    b += '<text x="480" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">Infinitos sem período</text>'
    return _svg_wrap(620, 162, "União dos racionais e irracionais formando os números reais", b)


def svg_8_c05() -> str:
    # Uso de variáveis na geometria
    b = _header(620, "Perímetro e Área com Expressões Algébricas")
    b += '<rect x="64" y="54" width="210" height="72" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>'
    b += '<text x="169" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#1d4ed8">x + 3</text>'
    b += '<text x="52" y="94" text-anchor="end" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#1d4ed8">x</text>'
    b += '<text x="169" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">A = x(x + 3) = x² + 3x</text>'
    b += '<rect x="330" y="48" width="256" height="84" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>'
    b += '<text x="458" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">Perímetro (soma dos 4 lados)</text>'
    b += '<text x="458" y="98" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#0f172a">P = 2(x + 3) + 2x = 4x + 6</text>'
    b += '<text x="458" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">Se x = 4 cm → P = 22 cm e A = 28 cm²</text>'
    return _svg_wrap(620, 152, "Retângulo com lados algébricos x e x+3", b)


def svg_8_c06() -> str:
    # Operações com polinômios (distributiva em área)
    b = _header(620, "Multiplicação de polinômios: (x + 2)(x + 3)")
    b += '<rect x="74" y="54" width="120" height="44" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>'
    b += '<text x="134" y="81" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#1e3a8a">x²</text>'
    b += '<rect x="194" y="54" width="84" height="44" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.8"/>'
    b += '<text x="236" y="81" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#5b21b6">3x</text>'
    b += '<rect x="74" y="98" width="120" height="36" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>'
    b += '<text x="134" y="121" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#065f46">2x</text>'
    b += '<rect x="194" y="98" width="84" height="36" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>'
    b += '<text x="236" y="121" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#92400e">6</text>'
    b += '<text x="134" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#0f172a">x</text>'
    b += '<text x="236" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#0f172a">+3</text>'
    b += '<text x="64" y="81" text-anchor="end" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#0f172a">x</text>'
    b += '<text x="64" y="121" text-anchor="end" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#0f172a">+2</text>'
    b += '<rect x="318" y="54" width="270" height="80" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>'
    b += '<text x="453" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="900" fill="#0f172a">x² + 3x + 2x + 6</text>'
    b += '<text x="453" y="110" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="900" fill="#2563eb">= x² + 5x + 6</text>'
    return _svg_wrap(620, 156, "Modelo de área para multiplicação de polinômios (x+2)(x+3)", b)


def svg_8_c07() -> str:
    # Paralelas cortadas por transversal
    b = _header(620, "Duas paralelas (r // s) cortadas por transversal (t)")
    b += '<line x1="60" y1="68" x2="340" y2="68" stroke="#1d4ed8" stroke-width="2.6"/>'
    b += '<line x1="60" y1="116" x2="340" y2="116" stroke="#1d4ed8" stroke-width="2.6"/>'
    b += '<line x1="150" y1="36" x2="262" y2="148" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<text x="50" y="72" text-anchor="end" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#1d4ed8">r</text>'
    b += '<text x="50" y="120" text-anchor="end" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#1d4ed8">s</text>'
    b += '<text x="270" y="148" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#0f172a">t</text>'
    # Destaque ângulos iguais (vermelho) e suplementares (verde)
    b += '<circle cx="195" cy="60" r="8" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/><text x="195" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="#991b1b">a</text>'
    b += '<circle cx="243" cy="108" r="8" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/><text x="243" y="112" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="#991b1b">a</text>'
    b += '<circle cx="168" cy="77" r="8" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/><text x="168" y="81" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="#065f46">b</text>'
    b += '<circle cx="216" cy="125" r="8" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/><text x="216" y="129" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="#065f46">b</text>'
    # Legenda direita
    b += '<rect x="372" y="42" width="222" height="98" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<text x="483" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">Relações-Chave</text>'
    b += '<text x="483" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#be123c">Correspondentes/Alternos: iguais</text>'
    b += '<text x="483" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#047857">Colaterais: a + b = 180°</text>'
    b += '<text x="483" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#1d4ed8">OPV: sempre iguais</text>'
    return _svg_wrap(620, 160, "Retas paralelas cortadas por transversal com ângulos correspondentes e colaterais", b)


def svg_8_c08() -> str:
    # Triângulos: soma interna e ângulo externo
    b = _header(620, "Soma dos ângulos internos = 180° e Teorema do Ângulo Externo")
    b += '<line x1="70" y1="126" x2="368" y2="126" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>'
    b += '<polygon points="94,126 196,46 286,126" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>'
    b += '<text x="122" y="118" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#2563eb">α</text>'
    b += '<text x="195" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#059669">β</text>'
    b += '<text x="262" y="118" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#7c3aed">γ</text>'
    b += '<path d="M 314,126 A 28,28 0 0 0 266,108" fill="none" stroke="#e11d48" stroke-width="2.4"/>'
    b += '<text x="314" y="106" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#be123c">e</text>'
    b += '<rect x="386" y="46" width="208" height="90" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.5"/>'
    b += '<text x="490" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">α + β + γ = 180°</text>'
    b += '<text x="490" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#be123c">e = α + β</text>'
    b += '<text x="490" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">Externo = soma dos 2 não adjacentes</text>'
    return _svg_wrap(620, 156, "Soma dos ângulos internos e ângulo externo de um triângulo", b)


def svg_8_c09() -> str:
    # Generalizações / sequências
    b = _header(620, "Generalizando padrões: da figura à fórmula")
    for n in range(1, 4):
        cx = 76 + (n - 1) * 124
        b += f'<rect x="{cx - 46}" y="46" width="92" height="72" rx="10" fill="#f8fafc" stroke="#2563eb" stroke-width="1.5"/>'
        for k in range(n):
            b += f'<circle cx="{cx - 24 + k * 24}" cy="76" r="6" fill="#2563eb"/>'
        b += f'<circle cx="{cx}" cy="96" r="6" fill="#e11d48"/>'
        b += f'<text x="{cx}" y="135" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="800" fill="#334155">n={n} → {n+1} pts</text>'
    b += '<rect x="404" y="46" width="186" height="72" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>'
    b += '<text x="497" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">Termo geral (lei)</text>'
    b += '<text x="497" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="900" fill="#0f172a">aₙ = n + 1</text>'
    return _svg_wrap(620, 154, "Sequência visual de figuras generalizada por a_n = n + 1", b)


def svg_8_c10() -> str:
    # Polígonos: diagonais e soma dos ângulos
    b = _header(620, "Polígonos (n lados): diagonais e soma dos ângulos")
    cx, cy, r = 148, 92, 50
    pts = [(cx + r * math.cos(-math.pi / 2 + 2 * math.pi * k / 5), cy + r * math.sin(-math.pi / 2 + 2 * math.pi * k / 5)) for k in range(5)]
    pts_s = " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    b += f'<polygon points="{pts_s}" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>'
    # Diagonais a partir de pts[0]
    for k in (2, 3):
        b += f'<line x1="{pts[0][0]:.1f}" y1="{pts[0][1]:.1f}" x2="{pts[k][0]:.1f}" y2="{pts[k][1]:.1f}" stroke="#e11d48" stroke-width="1.9" stroke-dasharray="4 3"/>'
    for px, py in pts:
        b += f'<circle cx="{px:.1f}" cy="{py:.1f}" r="3.8" fill="#1d4ed8"/>'
    b += '<rect x="256" y="42" width="332" height="100" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<text x="422" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#1d4ed8">Sᵢ = (n − 2) · 180°</text>'
    b += '<text x="422" y="94" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#be123c">d = n(n − 3) / 2</text>'
    b += '<text x="422" y="120" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#047857">Sₑ = 360°  •  aᵢ + aₑ = 180°</text>'
    return _svg_wrap(620, 160, "Pentágono com diagonais e fórmulas de polígonos", b)


def svg_8_c11() -> str:
    # Produtos notáveis: quadrado da soma (a+b)^2
    b = _header(620, "Demonstração geométrica: (a + b)² = a² + 2ab + b²")
    b += '<rect x="64" y="48" width="66" height="66" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>'
    b += '<text x="97" y="86" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="900" fill="#1e3a8a">a²</text>'
    b += '<rect x="130" y="48" width="36" height="66" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>'
    b += '<text x="148" y="86" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#065f46">ab</text>'
    b += '<rect x="64" y="114" width="66" height="34" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>'
    b += '<text x="97" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#065f46">ab</text>'
    b += '<rect x="130" y="114" width="36" height="34" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>'
    b += '<text x="148" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#92400e">b²</text>'
    b += '<text x="97" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800">a</text>'
    b += '<text x="148" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800">b</text>'
    b += '<text x="54" y="86" text-anchor="end" font-family="Georgia,serif" font-size="11.5" font-weight="800">a</text>'
    b += '<text x="54" y="135" text-anchor="end" font-family="Georgia,serif" font-size="11.5" font-weight="800">b</text>'
    b += '<rect x="218" y="48" width="374" height="100" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<text x="405" y="74" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#1d4ed8">(a + b)² = a² + 2ab + b²</text>'
    b += '<text x="405" y="99" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#7c3aed">(a − b)² = a² − 2ab + b²</text>'
    b += '<text x="405" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#059669">(a + b)(a − b) = a² − b²</text>'
    return _svg_wrap(620, 164, "Área geométrica de (a+b) ao quadrado e os três produtos notáveis", b)


def svg_8_c12() -> str:
    # Fatoração
    b = _header(620, "Fatoração: transformar soma/subtração em produto")
    cards = [
        (28, "#eff6ff", "#2563eb", "Fator Comum", "ab + ac = a(b + c)"),
        (222, "#f5f3ff", "#7c3aed", "Dif. de Quadrados", "a² − b² = (a+b)(a−b)"),
        (416, "#ecfdf5", "#059669", "Trinômio Q. Perfeito", "a² ± 2ab + b² = (a±b)²"),
    ]
    for x, bg, cor, tit, expr in cards:
        b += f'<rect x="{x}" y="44" width="176" height="86" rx="10" fill="{bg}" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<text x="{x + 88}" y="68" text-anchor="middle" font-family="{FONT}" font-size="11" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 88}" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#0f172a">{expr}</text>'
    b += '<text x="310" y="149" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Dica: comece sempre procurando um fator comum em evidência!</text>'
    return _svg_wrap(620, 164, "Principais técnicas de fatoração algébrica", b)


def svg_8_c13() -> str:
    # Frações algébricas
    b = _header(620, "Frações Algébricas: simplifique fatores, nunca parcelas")
    b += '<rect x="30" y="42" width="268" height="96" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>'
    b += '<text x="164" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">✓ CORRETO (fator comum)</text>'
    b += '<text x="164" y="88" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#0f172a">(x² − 4)/(x − 2)</text>'
    b += '<text x="164" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#047857">= (x+2)(x−2)/(x−2) = x + 2</text>'
    b += '<text x="164" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#065f46">Condição: x ≠ 2 (denominador ≠ 0)</text>'
    b += '<rect x="322" y="42" width="268" height="96" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/>'
    b += '<text x="456" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#be123c">✗ ERRO CLÁSSICO</text>'
    b += '<text x="456" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="800" fill="#9f1239">(x + 3) / x  ≠  3</text>'
    b += '<text x="456" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#be123c">Não cancele termos somados!</text>'
    return _svg_wrap(620, 156, "Simplificação correta vs incorreta em frações algébricas", b)


def svg_8_c14() -> str:
    # Árvore de quadriláteros
    b = _header(620, "Hierarquia dos Quadriláteros Notáveis")
    b += '<rect x="220" y="36" width="180" height="30" rx="8" fill="#1e3a8a"/><text x="310" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#fff">Paralelogramo (2 pares //)</text>'
    b += '<line x1="270" y1="66" x2="176" y2="84" stroke="#64748b" stroke-width="1.8"/>'
    b += '<line x1="350" y1="66" x2="444" y2="84" stroke="#64748b" stroke-width="1.8"/>'
    b += '<rect x="88" y="84" width="176" height="28" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><text x="176" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">Retângulo (4 âng. = 90°)</text>'
    b += '<rect x="356" y="84" width="176" height="28" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/><text x="444" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">Losango (4 lados iguais)</text>'
    b += '<line x1="176" y1="112" x2="270" y2="128" stroke="#64748b" stroke-width="1.8"/>'
    b += '<line x1="444" y1="112" x2="350" y2="128" stroke="#64748b" stroke-width="1.8"/>'
    b += '<rect x="210" y="124" width="200" height="28" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/><text x="310" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#047857">Quadrado (lados e âng. iguais)</text>'
    return _svg_wrap(620, 166, "Hierarquia de paralelogramo, retângulo, losango e quadrado", b)


def svg_8_c15() -> str:
    # Fluxo equação fracionária
    b = _header(640, "Roteiro seguro para resolver Equação Fracionária")
    steps = [
        (22, "#e11d48", "1. Restrição", "den ≠ 0"),
        (174, "#2563eb", "2. MMC", "iguale os den."),
        (326, "#7c3aed", "3. Resolva", "corte os den."),
        (478, "#059669", "4. Confira", "vale na rest.?"),
    ]
    for i, (x, cor, t1, t2) in enumerate(steps):
        b += f'<rect x="{x}" y="48" width="140" height="68" rx="12" fill="{cor}" opacity="0.12" stroke="{cor}" stroke-width="2"/>'
        b += f'<text x="{x + 70}" y="76" text-anchor="middle" font-family="{FONT}" font-size="11.5" font-weight="900" fill="{cor}">{t1}</text>'
        b += f'<text x="{x + 70}" y="98" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="700" fill="#1e293b">{t2}</text>'
        if i < 3:
            b += f'<polygon points="{x + 150},82 {x + 142},76 {x + 142},88" fill="#64748b"/>'
    b += '<text x="320" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#be123c">Se a raiz encontrada anular algum denominador, ela é descartada (S = ∅).</text>'
    return _svg_wrap(640, 170, "Fluxo em 4 passos para resolver equações fracionárias", b)


def svg_8_c16() -> str:
    # Sistema de equações: x + y = 5 e x - y = 1 → (3, 2)
    b = _header(620, "Solução gráfica do sistema: x + y = 5 e x − y = 1 → (3, 2)")
    ox, oy, sx, sy = 152, 168, 30, 22
    b += _cartesiano_base(ox, oy, 620, 214, -1, 6, -1, 5, sx, sy, 1, 1)
    # Reta 1: y = 5 - x -> (0,5) a (6,-1)
    b += f'<line x1="{ox + 0*sx:.1f}" y1="{oy - 5*sy:.1f}" x2="{ox + 6*sx:.1f}" y2="{oy - (-1)*sy:.1f}" stroke="#2563eb" stroke-width="2.6"/>'
    # Reta 2: y = x - 1 -> (0,-1) a (6,5)
    b += f'<line x1="{ox + 0*sx:.1f}" y1="{oy - (-1)*sy:.1f}" x2="{ox + 6*sx:.1f}" y2="{oy - 5*sy:.1f}" stroke="#e11d48" stroke-width="2.6"/>'
    # Interseção (3,2)
    ix, iy = ox + 3 * sx, oy - 2 * sy
    b += f'<line x1="{ix:.1f}" y1="{iy:.1f}" x2="{ix:.1f}" y2="{oy:.1f}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 3"/>'
    b += f'<line x1="{ox:.1f}" y1="{iy:.1f}" x2="{ix:.1f}" y2="{iy:.1f}" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 3"/>'
    b += f'<circle cx="{ix:.1f}" cy="{iy:.1f}" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.8"/>'
    b += f'<text x="{ix + 10:.1f}" y="{iy - 8:.1f}" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#047857">S = (3, 2)</text>'
    # Legenda lateral
    b += '<rect x="386" y="48" width="210" height="114" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<line x1="402" y1="74" x2="428" y2="74" stroke="#2563eb" stroke-width="3"/><text x="436" y="78" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#1d4ed8">x + y = 5</text>'
    b += '<line x1="402" y1="100" x2="428" y2="100" stroke="#e11d48" stroke-width="3"/><text x="436" y="104" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#be123c">x − y = 1</text>'
    b += '<text x="491" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#047857">Concorrentes → 1 solução</text>'
    b += '<text x="491" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#475569">Paralelas → ∅ • Coincidentes → ∞</text>'
    return _svg_wrap(620, 214, "Plano cartesiano com interseção de x+y=5 e x-y=1 em (3, 2)", b)


def svg_8_c17() -> str:
    # Casos de congruência
    b = _header(640, "Os 4 Casos de Congruência de Triângulos (mesma forma e tamanho)")
    casos = [
        (24, "LLL", "3 lados iguais", "#2563eb"),
        (178, "LAL", "2 lados + âng. entre eles", "#059669"),
        (332, "ALA", "2 âng. + lado entre eles", "#7c3aed"),
        (486, "LAAₒ", "lado + 2 ângulos", "#d97706"),
    ]
    for x, sig, desc, cor in casos:
        b += f'<rect x="{x}" y="42" width="132" height="100" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<polygon points="{x + 26},104 {x + 62},60 {x + 106},104" fill="{cor}" opacity="0.16" stroke="{cor}" stroke-width="2"/>'
        b += f'<text x="{x + 66}" y="124" text-anchor="middle" font-family="{FONT}" font-size="13" font-weight="900" fill="{cor}">{sig}</text>'
        b += f'<text x="{x + 66}" y="136" text-anchor="middle" font-family="{FONT}" font-size="8.6" font-weight="700" fill="#475569">{desc}</text>'
    return _svg_wrap(640, 158, "Casos de congruência LLL, LAL, ALA e LAAo", b)


def svg_8_c18() -> str:
    # Pontos notáveis de triângulos
    b = _header(640, "Os 4 Pontos Notáveis do Triângulo")
    pts_info = [
        (24, "Baricentro (G)", "Medianas", "#2563eb", "2:1 do vértice"),
        (178, "Incentro (I)", "Bissetrizes", "#059669", "círculo inscrito"),
        (332, "Circuncentro (O)", "Mediatrizes", "#7c3aed", "círculo circunscrito"),
        (486, "Ortocentro (H)", "Alturas", "#e11d48", "encontro das 90°"),
    ]
    for x, tit, cev, cor, extra in pts_info:
        b += f'<rect x="{x}" y="40" width="132" height="104" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.5"/>'
        b += f'<polygon points="{x + 24},104 {x + 62},58 {x + 108},104" fill="{cor}" opacity="0.1" stroke="#334155" stroke-width="1.6"/>'
        b += f'<circle cx="{x + 64}" cy="88" r="4.5" fill="{cor}"/>'
        b += f'<text x="{x + 66}" y="120" text-anchor="middle" font-family="{FONT}" font-size="10.2" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 66}" y="134" text-anchor="middle" font-family="{FONT}" font-size="8.6" font-weight="700" fill="#475569">{cev} • {extra}</text>'
    return _svg_wrap(640, 160, "Baricentro, Incentro, Circuncentro e Ortocentro", b)


def svg_8_c19() -> str:
    # Estatística: barras, pizza e linha
    b = _header(640, "Principais Tipos de Gráficos Estatísticos")
    # Barras
    b += '<rect x="24" y="38" width="184" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    for i, h_b in enumerate([26, 48, 36, 56]):
        b += f'<rect x="{46 + i * 36}" y="{118 - h_b}" width="24" height="{h_b}" rx="3" fill="#2563eb"/>'
    b += '<text x="116" y="136" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">Colunas / Barras</text>'
    # Pizza (setores)
    b += '<rect x="228" y="38" width="184" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<circle cx="320" cy="84" r="32" fill="#e2e8f0"/>'
    b += '<path d="M 320,84 L 320,52 A 32,32 0 1 1 288,84 Z" fill="#059669"/>'
    b += '<path d="M 320,84 L 288,84 A 32,32 0 0 1 320,52 Z" fill="#f59e0b"/>'
    b += '<text x="320" y="136" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#047857">Setores (100% = 360°)</text>'
    # Linha
    b += '<rect x="432" y="38" width="184" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<polyline points="454,106 490,82 528,92 566,64 594,72" fill="none" stroke="#7c3aed" stroke-width="2.6"/>'
    for px, py in [(454, 106), (490, 82), (528, 92), (566, 64), (594, 72)]:
        b += f'<circle cx="{px}" cy="{py}" r="3.5" fill="#7c3aed"/>'
    b += '<text x="524" y="136" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">Linhas (evolução)</text>'
    return _svg_wrap(640, 160, "Gráficos de barras, setores e linhas", b)


def svg_8_c20() -> str:
    # Inequações do 1º grau — alerta sinal negativo
    b = _header(620, "Inequação do 1º grau: atenção ao multiplicar por (−1)!")
    b += '<rect x="30" y="40" width="268" height="96" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>'
    b += '<text x="164" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#be123c">Inverte o sinal!</text>'
    b += '<text x="164" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-weight="800" fill="#0f172a">−2x &gt; 6  ⇒  x &lt; −3</text>'
    b += '<text x="164" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#9f1239">Ao dividir/multiplicar por negativo</text>'
    # Reta solução x < -3
    b += '<rect x="322" y="40" width="268" height="96" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>'
    b += '<text x="456" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">Representação na reta</text>'
    b += '<line x1="346" y1="96" x2="564" y2="96" stroke="#cbd5e1" stroke-width="2"/>'
    b += '<line x1="346" y1="96" x2="478" y2="96" stroke="#2563eb" stroke-width="5.5" stroke-linecap="round"/>'
    b += '<circle cx="478" cy="96" r="6" fill="#fff" stroke="#2563eb" stroke-width="2.4"/>'
    b += '<text x="478" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">−3 (aberto: não inclui)</text>'
    return _svg_wrap(620, 152, "Inversão do sinal na inequação e representação na reta", b)


def svg_8_c21() -> str:
    # Circunferência e seus elementos
    b = _header(620, "Elementos da Circunferência e do Círculo")
    cx, cy, r = 176, 94, 52
    b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>'
    b += f'<line x1="{cx - r}" y1="{cy}" x2="{cx + r}" y2="{cy}" stroke="#059669" stroke-width="2.2"/>'
    b += f'<line x1="{cx}" y1="{cy}" x2="{cx + 36}" y2="{cy - 37}" stroke="#e11d48" stroke-width="2.2"/>'
    b += f'<line x1="{cx - 32}" y1="{cy - 41}" x2="{cx + 32}" y2="{cy - 41}" stroke="#7c3aed" stroke-width="2"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="4" fill="#0f172a"/><text x="{cx - 4}" y="{cy + 15}" font-family="' + FONT + '" font-size="10" font-weight="900">O</text>'
    b += f'<text x="{cx + 22}" y="{cy - 22}" font-family="Georgia,serif" font-size="11" font-weight="900" fill="#be123c">r</text>'
    b += f'<text x="{cx - 26}" y="{cy + 13}" font-family="Georgia,serif" font-size="10.5" font-weight="900" fill="#047857">d = 2r</text>'
    # Legenda
    b += '<rect x="292" y="42" width="298" height="104" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    leg = [("#be123c", "Raio (r): centro até a borda", 66), ("#047857", "Diâmetro (d = 2r): maior corda", 88), ("#6d28d9", "Corda: liga dois pontos da borda", 110), ("#1d4ed8", "Círculo = borda + região interna", 132)]
    for cor, txt, yy in leg:
        b += f'<text x="312" y="{yy}" font-family="' + FONT + f'" font-size="11" font-weight="800" fill="{cor}">• {txt}</text>'
    return _svg_wrap(620, 162, "Raio, diâmetro, corda e centro da circunferência", b)


def svg_8_c22() -> str:
    # Árvore de contagem (2 x 3 = 6)
    b = _header(620, "Princípio Fundamental da Contagem (PFC): 2 × 3 = 6")
    b += '<circle cx="88" cy="90" r="14" fill="#1e3a8a"/><text x="88" y="94" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#fff">Início</text>'
    for i, (m, ym, cor) in enumerate([("Cara", 60, "#2563eb"), ("Coroa", 120, "#7c3aed")]):
        b += f'<line x1="102" y1="90" x2="210" y2="{ym}" stroke="{cor}" stroke-width="2"/>'
        b += f'<rect x="210" y="{ym - 12}" width="66" height="24" rx="6" fill="{cor}"/><text x="243" y="{ym + 4}" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#fff">{m}</text>'
        for j, opt in enumerate(["1", "2", "3"]):
            yo = ym - 20 + j * 20
            b += f'<line x1="276" y1="{ym}" x2="360" y2="{yo}" stroke="{cor}" stroke-width="1.4"/>'
            b += f'<text x="372" y="{yo + 4}" font-family="' + FONT + f'" font-size="10.5" font-weight="800" fill="#0f172a">({m[0]}, {opt})</text>'
    b += '<rect x="444" y="48" width="146" height="84" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>'
    b += '<text x="517" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">Total de casos</text>'
    b += '<text x="517" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="900" fill="#0f172a">2 × 3 = 6</text>'
    return _svg_wrap(620, 158, "Árvore de possibilidades 2 vezes 3 igual a 6", b)


# =========================================================================
# DIAGRAMAS ESPECÍFICOS — 9º ANO
# =========================================================================

def svg_9_c01() -> str:
    # Razão e proporção + escala
    b = _header(620, "Razão, Escala e Propriedade Fundamental da Proporção")
    cards = [
        (26, "#eff6ff", "#2563eb", "Razão", "a / b  (b ≠ 0)", "compara por divisão"),
        (222, "#f5f3ff", "#7c3aed", "Escala", "desenho / real", "mesma unidade!"),
        (418, "#ecfdf5", "#059669", "Proporção", "a/b = c/d", "⇔ a · d = b · c"),
    ]
    for x, bg, cor, tit, fml, sub in cards:
        b += f'<rect x="{x}" y="42" width="176" height="96" rx="12" fill="{bg}" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<text x="{x + 88}" y="66" text-anchor="middle" font-family="{FONT}" font-size="12" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 88}" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="900" fill="#0f172a">{fml}</text>'
        b += f'<text x="{x + 88}" y="122" text-anchor="middle" font-family="' + FONT + f'" font-size="10" font-weight="700" fill="#475569">{sub}</text>'
    return _svg_wrap(620, 156, "Razão, escala e proporção", b)


def svg_9_c02() -> str:
    # Potenciação e notação científica
    b = _header(640, "Propriedades das Potências e Notação Científica")
    b += '<rect x="26" y="40" width="356" height="104" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>'
    props = [
        ("aᵐ · aⁿ = aᵐ⁺ⁿ", 66),
        ("aᵐ ÷ aⁿ = aᵐ⁻ⁿ", 88),
        ("(aᵐ)ⁿ = aᵐ·ⁿ", 110),
        ("a⁻ⁿ = 1 / aⁿ   •   a⁰ = 1", 132),
    ]
    for txt, yy in props:
        b += f'<text x="204" y="{yy}" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="800" fill="#1e3a8a">{txt}</text>'
    b += '<rect x="398" y="40" width="216" height="104" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>'
    b += '<text x="506" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">Notação Científica</text>'
    b += '<text x="506" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="900" fill="#0f172a">a · 10ⁿ</text>'
    b += '<text x="506" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#5b21b6">1 ≤ a &lt; 10  e  n ∈ ℤ</text>'
    b += '<text x="506" y="132" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">Ex.: 4500 = 4,5 · 10³</text>'
    return _svg_wrap(640, 160, "Propriedades da potenciação e notação científica", b)


def svg_9_c03() -> str:
    # Radiciação
    b = _header(620, "Radiciação: inversão da potência, simplificação e racionalização")
    cards = [
        (26, "#ecfdf5", "#059669", "Relação Inversa", "ⁿ√(aᵐ) = aᵐ/ⁿ", "3² = 9 ⇔ √9 = 3"),
        (222, "#eff6ff", "#2563eb", "Simplificação", "√12 = 2√3", "√(4·3) = √4·√3"),
        (418, "#fffbeb", "#d97706", "Racionalização", "1/√2 = √2/2", "× √2/√2"),
    ]
    for x, bg, cor, tit, fml, ex in cards:
        b += f'<rect x="{x}" y="42" width="176" height="96" rx="12" fill="{bg}" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<text x="{x + 88}" y="66" text-anchor="middle" font-family="{FONT}" font-size="11.5" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 88}" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="900" fill="#0f172a">{fml}</text>'
        b += f'<text x="{x + 88}" y="122" text-anchor="middle" font-family="' + FONT + f'" font-size="10" font-weight="700" fill="#475569">{ex}</text>'
    return _svg_wrap(620, 156, "Potência fracionária, simplificação e racionalização de radicais", b)


def svg_9_c04() -> str:
    # Segmentos proporcionais
    b = _header(620, "Segmentos Proporcionais: razão constante k")
    segs = [(60, 160, "AB = 4", "#2563eb"), (220, 370, "CD = 6", "#7c3aed"), (60, 260, "EF = 8", "#059669"), (320, 620 - 60, "GH = 12", "#d97706")]
    ys = [64, 64, 108, 108]
    for (x1, x2, lbl, cor), yy in zip(segs, ys):
        b += f'<line x1="{x1}" y1="{yy}" x2="{x2}" y2="{yy}" stroke="{cor}" stroke-width="6" stroke-linecap="round"/>'
        b += f'<text x="{(x1 + x2) / 2:.1f}" y="{yy - 10}" text-anchor="middle" font-family="' + FONT + f'" font-size="11" font-weight="900" fill="{cor}">{lbl}</text>'
    b += '<text x="310" y="146" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">AB / CD = 4/6 = 2/3  =  EF / GH = 8/12 = 2/3</text>'
    return _svg_wrap(620, 162, "Segmentos proporcionais com mesma razão 2/3", b)


def svg_9_c05() -> str:
    # Triângulos semelhantes (k = 2)
    b = _header(620, "Triângulos Semelhantes: ângulos iguais e lados proporcionais (k = 2)")
    b += '<polygon points="90,126 90,74 160,126" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.2"/>'
    b += '<text x="80" y="102" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">3</text>'
    b += '<text x="125" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">4</text>'
    b += '<text x="132" y="92" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">5</text>'
    b += '<text x="234" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#7c3aed">∼ (×2)</text>'
    b += '<polygon points="310,126 310,44 450,126" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.2"/>'
    b += '<text x="300" y="88" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">6</text>'
    b += '<text x="380" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">8</text>'
    b += '<text x="392" y="76" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">10</text>'
    b += '<text x="530" y="90" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">Área: k² = 4×</text>'
    b += '<text x="530" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Perímetro: k = 2×</text>'
    return _svg_wrap(620, 158, "Triângulos semelhantes 3-4-5 e 6-8-10 com razão k = 2", b)


def svg_9_c06() -> str:
    # Teorema de Tales
    b = _header(620, "Teorema de Tales: feixe de paralelas (r // s // t)")
    for y, lbl in [(52, "r"), (92, "s"), (132, "t")]:
        b += f'<line x1="72" y1="{y}" x2="342" y2="{y}" stroke="#2563eb" stroke-width="2.4"/>'
        b += f'<text x="58" y="{y + 4}" text-anchor="end" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#1d4ed8">{lbl}</text>'
    b += '<line x1="118" y1="40" x2="180" y2="144" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<line x1="286" y1="40" x2="232" y2="144" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<text x="128" y="76" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#e11d48">a</text>'
    b += '<text x="150" y="118" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#059669">b</text>'
    b += '<text x="276" y="76" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#e11d48">c</text>'
    b += '<text x="254" y="118" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#059669">d</text>'
    b += '<rect x="378" y="46" width="212" height="92" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>'
    b += '<text x="484" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="900" fill="#0f172a">a/b = c/d</text>'
    b += '<text x="484" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#1d4ed8">Segmentos correspondentes proporcionais</text>'
    return _svg_wrap(620, 158, "Teorema de Tales com três retas paralelas e duas transversais", b)


def svg_9_c09() -> str:
    # Bhaskara e os 3 casos do Delta
    b = _header(640, "Equação do 2º grau (ax² + bx + c = 0): o papel do Δ")
    casos = [
        (24, "Δ &gt; 0", "2 raízes reais", "#059669", "M 54,60 Q 116,138 178,60", [(74, 90), (158, 90)]),
        (228, "Δ = 0", "1 raiz dupla", "#2563eb", "M 258,46 Q 320,134 382,46", [(320, 90)]),
        (432, "Δ &lt; 0", "0 raízes reais", "#e11d48", "M 462,46 Q 524,104 586,46", []),
    ]
    for x, tit, sub, cor, path_d, dots in casos:
        b += f'<rect x="{x}" y="36" width="184" height="114" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<line x1="{x + 18}" y1="90" x2="{x + 166}" y2="90" stroke="#64748b" stroke-width="1.5"/>'
        b += f'<path d="{path_d}" fill="none" stroke="{cor}" stroke-width="2.6"/>'
        for dx, dy in dots:
            b += f'<circle cx="{dx}" cy="{dy}" r="4.5" fill="{cor}"/>'
        b += f'<text x="{x + 92}" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 92}" y="140" text-anchor="middle" font-family="' + FONT + f'" font-size="9.5" font-weight="700" fill="#475569">{sub}</text>'
    return _svg_wrap(640, 166, "Três casos do discriminante delta com parábolas", b)


def svg_9_c10() -> str:
    # Equações redutíveis ao 2º grau
    b = _header(620, "Equações Redutíveis ao 2º Grau: troca de variável e conferência")
    b += '<rect x="30" y="44" width="268" height="92" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>'
    b += '<text x="164" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">Biquadrada (x⁴)</text>'
    b += '<text x="164" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">ax⁴ + bx² + c = 0</text>'
    b += '<text x="164" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#1e40af">Troque y = x² → ache x = ±√y</text>'
    b += '<rect x="322" y="44" width="268" height="92" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/>'
    b += '<text x="456" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#be123c">Irracional (√x)</text>'
    b += '<text x="456" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="800" fill="#0f172a">Isole a raiz e eleve ao²</text>'
    b += '<text x="456" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#be123c">Obrigatório conferir na equação original!</text>'
    return _svg_wrap(620, 154, "Equação biquadrada e equação irracional", b)


def svg_9_c11() -> str:
    # Triângulo retângulo 3-4-5 e Pitágoras
    b = _header(620, "Teorema de Pitágoras: 3² + 4² = 5²  (9 + 16 = 25)")
    # Triângulo
    b += '<polygon points="150,126 150,62 235,126" fill="#eff6ff" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<rect x="150" y="114" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.5"/>'
    # Quadrados sobre os catetos
    b += '<rect x="96" y="62" width="54" height="64" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" opacity="0.85"/>'
    b += '<text x="123" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">3²=9</text>'
    b += '<rect x="150" y="126" width="85" height="30" fill="#d1fae5" stroke="#059669" stroke-width="1.5" opacity="0.9"/>'
    b += '<text x="192" y="145" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#047857">4² = 16</text>'
    b += '<text x="200" y="88" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#be123c">a = 5</text>'
    b += '<rect x="298" y="48" width="290" height="96" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<text x="443" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="900" fill="#0f172a">a² = b² + c²</text>'
    b += '<text x="443" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#2563eb">h² = m · n  •  a · h = b · c</text>'
    b += '<text x="443" y="126" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="800" fill="#059669">b² = a · m  •  c² = a · n</text>'
    return _svg_wrap(620, 168, "Teorema de Pitágoras 3-4-5 e relações métricas", b)


def svg_9_c12() -> str:
    # Trigonometria no triângulo retângulo
    b = _header(620, "Trigonometria no Triângulo Retângulo (SOH-CAH-TOA)")
    b += '<polygon points="74,132 74,48 242,132" fill="#eff6ff" stroke="#0f172a" stroke-width="2.4"/>'
    b += '<rect x="74" y="120" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.5"/>'
    b += '<path d="M 206,132 A 36,36 0 0 0 212,117" fill="none" stroke="#7c3aed" stroke-width="2.2"/>'
    b += '<text x="196" y="126" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#6d28d9">α</text>'
    b += '<text x="64" y="92" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#059669">CO</text>'
    b += '<text x="158" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#2563eb">CA (adjacente)</text>'
    b += '<text x="166" y="80" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#be123c">Hipotenusa</text>'
    b += '<rect x="292" y="42" width="298" height="104" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<text x="441" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#047857">sen α = CO / Hip</text>'
    b += '<text x="441" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#1d4ed8">cos α = CA / Hip</text>'
    b += '<text x="441" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#be123c">tg α = CO / CA</text>'
    return _svg_wrap(620, 162, "Triângulo retângulo com seno, cosseno e tangente", b)


def svg_9_c13() -> str:
    # Função do 1º grau no plano cartesiano (malha + ticks!)
    b = _header(620, "Função do 1º Grau: f(x) = ax + b (crescente × decrescente)")
    ox, oy, sx, sy = 158, 120, 30, 22
    b += _cartesiano_base(ox, oy, 620, 214, -2, 4, -3, 3, sx, sy, 1, 1)
    # Reta crescente: f(x) = x - 2
    b += f'<line x1="{ox + (-1)*sx:.1f}" y1="{oy - (-3)*sy:.1f}" x2="{ox + 4*sx:.1f}" y2="{oy - 2*sy:.1f}" stroke="#2563eb" stroke-width="2.6"/>'
    b += f'<circle cx="{ox + 2*sx:.1f}" cy="{oy:.1f}" r="4.5" fill="#2563eb"/>'
    # Reta decrescente: g(x) = -x + 2
    b += f'<line x1="{ox + (-1)*sx:.1f}" y1="{oy - 3*sy:.1f}" x2="{ox + 4*sx:.1f}" y2="{oy - (-2)*sy:.1f}" stroke="#e11d48" stroke-width="2.6"/>'
    b += '<rect x="336" y="48" width="260" height="122" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<line x1="354" y1="74" x2="380" y2="74" stroke="#2563eb" stroke-width="3"/><text x="388" y="78" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#1d4ed8">f(x) = x − 2  (a &gt; 0: ↗)</text>'
    b += '<line x1="354" y1="100" x2="380" y2="100" stroke="#e11d48" stroke-width="3"/><text x="388" y="104" font-family="Georgia,serif" font-size="12" font-weight="800" fill="#be123c">g(x) = −x + 2 (a &lt; 0: ↘)</text>'
    b += '<text x="466" y="132" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#0f172a">b = ponto onde corta o eixo y</text>'
    b += '<text x="466" y="152" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#047857">Raiz (zero): x = −b / a</text>'
    return _svg_wrap(620, 214, "Plano cartesiano com função afim crescente e decrescente", b)


def svg_9_c14() -> str:
    # Parábola exata y = x² - 2x - 3 → raízes (-1,0), (3,0), vértice V(1,-4)
    b = _header(620, "Função do 2º Grau: y = x² − 2x − 3 (raízes, vértice e eixo)")
    ox, oy, sx, sy = 152, 92, 28, 19
    b += _cartesiano_base(ox, oy, 620, 216, -3, 5, -5, 3, sx, sy, 1, 1)
    # Eixo de simetria x = 1
    b += f'<line x1="{ox + 1*sx:.1f}" y1="{oy - 3*sy:.1f}" x2="{ox + 1*sx:.1f}" y2="{oy - (-5)*sy:.1f}" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>'
    # Parábola calculada ponto a ponto
    pts = []
    for k in range(-18, 39):
        xv = k / 10.0
        yv = xv * xv - 2 * xv - 3
        if -5.1 <= yv <= 3.1:
            pts.append(f"{ox + xv * sx:.1f},{oy - yv * sy:.1f}")
    b += f'<polyline points="{" ".join(pts)}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/>'
    # Raízes e vértice
    b += f'<circle cx="{ox + (-1)*sx:.1f}" cy="{oy:.1f}" r="4.5" fill="#059669"/>'
    b += f'<circle cx="{ox + 3*sx:.1f}" cy="{oy:.1f}" r="4.5" fill="#059669"/>'
    b += f'<circle cx="{ox + 1*sx:.1f}" cy="{oy - (-4)*sy:.1f}" r="5" fill="#e11d48"/>'
    b += f'<text x="{ox + 1*sx + 8:.1f}" y="{oy - (-4)*sy + 4:.1f}" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#be123c">V(1, −4)</text>'
    b += '<rect x="346" y="48" width="250" height="122" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<text x="471" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">a &gt; 0: concavidade ∪</text>'
    b += '<text x="471" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#047857">Raízes: x′ = −1  e  x″ = 3</text>'
    b += '<text x="471" y="118" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#be123c">xᵥ = −b/2a • yᵥ = −Δ/4a</text>'
    b += '<text x="471" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#6d28d9">Eixo de simetria: x = 1</text>'
    return _svg_wrap(620, 216, "Parábola y = x² - 2x - 3 com raízes e vértice V(1, -4)", b)


def svg_9_c15() -> str:
    # Estudo de sinais da parábola
    b = _header(620, "Estudo de sinais do 2º grau (a > 0): + | − | +")
    b += '<line x1="56" y1="92" x2="564" y2="92" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<path d="M 110,48 Q 310,164 510,48" fill="none" stroke="#2563eb" stroke-width="2.8"/>'
    # Regiões coloridas
    b += '<rect x="190" y="92" width="240" height="32" rx="4" fill="#fecaca" opacity="0.5"/>'
    b += '<circle cx="190" cy="92" r="5.5" fill="#0f172a"/><text x="190" y="142" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900">x₁</text>'
    b += '<circle cx="430" cy="92" r="5.5" fill="#0f172a"/><text x="430" y="142" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900">x₂</text>'
    b += '<text x="126" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#059669">+</text>'
    b += '<text x="310" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="18" font-weight="900" fill="#be123c">−</text>'
    b += '<text x="494" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#059669">+</text>'
    b += '<text x="310" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#475569">Entre as raízes: sinal oposto ao de a  •  Fora das raízes: mesmo sinal de a</text>'
    return _svg_wrap(620, 174, "Estudo de sinais de uma função quadrática com a > 0", b)


def svg_9_c16() -> str:
    # Lei dos Senos e Lei dos Cossenos
    b = _header(620, "Triângulo qualquer: Lei dos Senos e Lei dos Cossenos")
    b += '<polygon points="62,130 144,48 258,130" fill="#eff6ff" stroke="#0f172a" stroke-width="2.2"/>'
    b += '<text x="52" y="138" font-family="Georgia,serif" font-size="12" font-weight="900">B</text>'
    b += '<text x="140" y="42" font-family="Georgia,serif" font-size="12" font-weight="900">A</text>'
    b += '<text x="264" y="138" font-family="Georgia,serif" font-size="12" font-weight="900">C</text>'
    b += '<text x="160" y="146" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#1d4ed8">a</text>'
    b += '<text x="206" y="82" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#047857">b</text>'
    b += '<text x="94" y="82" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#be123c">c</text>'
    b += '<rect x="302" y="42" width="290" height="46" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>'
    b += '<text x="447" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#065f46">a/sen A = b/sen B = c/sen C = 2R</text>'
    b += '<rect x="302" y="96" width="290" height="46" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>'
    b += '<text x="447" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#9f1239">a² = b² + c² − 2bc · cos A</text>'
    return _svg_wrap(620, 160, "Lei dos senos e lei dos cossenos em triângulo qualquer", b)


def svg_9_c17() -> str:
    # Ângulo central e inscrito
    b = _header(620, "Circunferência: Ângulo Central (α) e Ângulo Inscrito (α/2)")
    cx, cy, r = 160, 96, 52
    b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>'
    # Arco inferior de 220° a 320° (visualmente embaixo)
    p1 = (cx - 34, cy + 40)
    p2 = (cx + 34, cy + 40)
    pv = (cx - 10, cy - 51)
    b += f'<line x1="{cx}" y1="{cy}" x2="{p1[0]}" y2="{p1[1]}" stroke="#e11d48" stroke-width="2"/>'
    b += f'<line x1="{cx}" y1="{cy}" x2="{p2[0]}" y2="{p2[1]}" stroke="#e11d48" stroke-width="2"/>'
    b += f'<line x1="{pv[0]}" y1="{pv[1]}" x2="{p1[0]}" y2="{p1[1]}" stroke="#059669" stroke-width="2"/>'
    b += f'<line x1="{pv[0]}" y1="{pv[1]}" x2="{p2[0]}" y2="{p2[1]}" stroke="#059669" stroke-width="2"/>'
    b += f'<circle cx="{cx}" cy="{cy}" r="3.5" fill="#be123c"/><text x="{cx}" y="{cy + 20}" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="900" fill="#be123c">α</text>'
    b += f'<circle cx="{pv[0]}" cy="{pv[1]}" r="3.5" fill="#047857"/><text x="{pv[0] + 2}" y="{pv[1] + 20}" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="900" fill="#047857">α/2</text>'
    b += '<rect x="276" y="46" width="314" height="96" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<text x="433" y="74" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#047857">Inscrito = metade do arco central</text>'
    b += '<text x="433" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#1d4ed8">C = 2πr   •   A = πr²</text>'
    b += '<text x="433" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">Em semicircunferência: inscrito = 90°</text>'
    return _svg_wrap(620, 160, "Ângulo central igual ao dobro do ângulo inscrito", b)


def svg_9_c19() -> str:
    # Juros simples (reta) x juros compostos (curva)
    b = _header(620, "Juros Simples (reta) × Juros Compostos (curva exponencial)")
    ox, oy, sx, sy = 76, 174, 48, 22
    b += _cartesiano_base(ox, oy, 620, 206, 0, 5, 0, 5, sx, sy, 1, 1)
    # Simples: C=1, i=50% -> y = 1 + 0.5t
    b += f'<line x1="{ox:.1f}" y1="{oy - 1*sy:.1f}" x2="{ox + 5*sx:.1f}" y2="{oy - 3.5*sy:.1f}" stroke="#2563eb" stroke-width="2.5"/>'
    # Compostos: y = 1 * (1.4)^t (cabe bem em 0..5.4!)
    pts = [f"{ox + (t/10)*sx:.1f},{oy - (1.38**(t/10))*sy:.1f}" for t in range(0, 51)]
    b += f'<polyline points="{" ".join(pts)}" fill="none" stroke="#e11d48" stroke-width="2.8"/>'
    b += '<rect x="364" y="48" width="232" height="114" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>'
    b += '<line x1="382" y1="74" x2="408" y2="74" stroke="#2563eb" stroke-width="3"/><text x="416" y="78" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#1d4ed8">Simples: M = C(1 + i·t)</text>'
    b += '<line x1="382" y1="102" x2="408" y2="102" stroke="#e11d48" stroke-width="3"/><text x="416" y="106" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#be123c">Compostos: M = C(1 + i)ᵗ</text>'
    b += '<text x="480" y="136" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">No longo prazo, os compostos</text>'
    b += '<text x="480" y="150" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">crescem muito mais rápido!</text>'
    return _svg_wrap(620, 206, "Comparação gráfica entre juros simples e compostos", b)


def svg_9_c20() -> str:
    # Medidas de tendência central
    b = _header(620, "Tendência Central no rol ordenado: [2, 4, 5, 5, 9]")
    dados = [(2, "#60a5fa"), (4, "#3b82f6"), (5, "#059669"), (5, "#059669"), (9, "#7c3aed")]
    for i, (v, cor) in enumerate(dados):
        cx = 128 + i * 90
        b += f'<rect x="{cx - 26}" y="52" width="52" height="44" rx="10" fill="{cor}" opacity="0.16" stroke="{cor}" stroke-width="2"/>'
        b += f'<text x="{cx}" y="80" text-anchor="middle" font-family="' + FONT + f'" font-size="18" font-weight="900" fill="{cor}">{v}</text>'
    b += '<rect x="52" y="112" width="160" height="34" rx="8" fill="#eff6ff" stroke="#93c5fd"/><text x="132" y="133" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">Média = 25 ÷ 5 = 5</text>'
    b += '<rect x="230" y="112" width="160" height="34" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/><text x="310" y="133" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#047857">Mediana = 5 (centro)</text>'
    b += '<rect x="408" y="112" width="160" height="34" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/><text x="488" y="133" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">Moda = 5 (mais freq.)</text>'
    return _svg_wrap(620, 162, "Média, mediana e moda de [2, 4, 5, 5, 9]", b)


def svg_9_c22() -> str:
    # Áreas de figuras planas
    b = _header(640, "Principais Fórmulas de Área de Figuras Planas")
    figs = [
        (22, "Retângulo", "b · h", "#2563eb", '<rect x="40" y="56" width="80" height="44" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>'),
        (146, "Triângulo", "(b · h) / 2", "#059669", '<polygon points="164,100 206,52 248,100" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>'),
        (270, "Paralelogramo", "b · h", "#7c3aed", '<polygon points="286,100 306,56 376,56 356,100" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>'),
        (394, "Trapézio", "(B+b)·h / 2", "#d97706", '<polygon points="410,100 426,56 482,56 498,100" fill="#fde68a" stroke="#d97706" stroke-width="2"/>'),
        (518, "Círculo", "π · r²", "#e11d48", '<circle cx="570" cy="78" r="26" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>'),
    ]
    for x, nome, fml, cor, shp in figs:
        b += f'<rect x="{x}" y="40" width="110" height="106" rx="10" fill="#f8fafc" stroke="{cor}" stroke-width="1.4"/>'
        b += shp
        b += f'<text x="{x + 55}" y="120" text-anchor="middle" font-family="{FONT}" font-size="10" font-weight="900" fill="{cor}">{nome}</text>'
        b += f'<text x="{x + 55}" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#0f172a">{fml}</text>'
    return _svg_wrap(640, 162, "Fórmulas de área de retângulo, triângulo, paralelogramo, trapézio e círculo", b)


def svg_9_c23() -> str:
    # Volume de sólidos
    b = _header(640, "Volume de Sólidos: V = Área da base × altura (1 dm³ = 1 L)")
    # Cubo
    b += '<rect x="30" y="40" width="184" height="108" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>'
    b += '<polygon points="94,76 142,76 142,116 94,116" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>'
    b += '<polygon points="94,76 114,58 162,58 142,76" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>'
    b += '<polygon points="142,76 162,58 162,98 142,116" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>'
    b += '<text x="122" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="900" fill="#1d4ed8">Cubo: V = a³</text>'
    # Paralelepípedo
    b += '<rect x="228" y="40" width="184" height="108" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>'
    b += '<polygon points="274,80 348,80 348,116 274,116" fill="#6ee7b7" stroke="#047857" stroke-width="1.6"/>'
    b += '<polygon points="274,80 296,62 370,62 348,80" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>'
    b += '<polygon points="348,80 370,62 370,98 348,116" fill="#34d399" stroke="#047857" stroke-width="1.6"/>'
    b += '<text x="320" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="900" fill="#047857">Bloco: V = c · l · h</text>'
    # Cilindro
    b += '<rect x="426" y="40" width="184" height="108" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>'
    b += '<rect x="492" y="66" width="56" height="46" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.6"/>'
    b += '<ellipse cx="520" cy="66" rx="28" ry="10" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.6"/>'
    b += '<ellipse cx="520" cy="112" rx="28" ry="10" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.6"/>'
    b += '<text x="518" y="138" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="900" fill="#5b21b6">Cilindro: V = πr²h</text>'
    return _svg_wrap(640, 164, "Volume de cubo, paralelepípedo e cilindro", b)


def svg_9_c07() -> str:
    # 9º Ano Produtos Notáveis: inclui cubo da soma e diferença de quadrados
    b = _header(640, "Produtos Notáveis: quadrado da soma e diferença de quadrados")
    # Área (a+b)^2
    b += '<rect x="34" y="46" width="58" height="58" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>'
    b += '<text x="63" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="900" fill="#1e3a8a">a²</text>'
    b += '<rect x="92" y="46" width="32" height="58" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>'
    b += '<text x="108" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="900" fill="#065f46">ab</text>'
    b += '<rect x="34" y="104" width="58" height="32" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>'
    b += '<text x="63" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="900" fill="#065f46">ab</text>'
    b += '<rect x="92" y="104" width="32" height="32" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>'
    b += '<text x="108" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="900" fill="#92400e">b²</text>'
    b += '<text x="79" y="150" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#1d4ed8">(a + b)²</text>'
    # Fórmulas completas 9º Ano
    b += '<rect x="160" y="42" width="452" height="106" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    rows = [
        ("(a ± b)² = a² ± 2ab + b²", "#1d4ed8", 68),
        ("(a + b)(a − b) = a² − b²", "#047857", 92),
        ("(a ± b)³ = a³ ± 3a²b + 3ab² ± b³", "#6d28d9", 116),
        ("Atenção: (a + b)² ≠ a² + b²  (não esqueça o 2ab!)", "#be123c", 137),
    ]
    for txt, cor, yy in rows:
        fs = "10" if yy == 137 else "13"
        b += f'<text x="386" y="{yy}" text-anchor="middle" font-family="Georgia,serif" font-size="{fs}" font-weight="900" fill="{cor}">{txt}</text>'
    return _svg_wrap(640, 164, "Produtos notáveis com quadrado e cubo da soma e diferença", b)


def svg_9_c08() -> str:
    # 9º Ano Fatoração: roteiro de escolha
    b = _header(640, "Como escolher a técnica de Fatoração?")
    cards = [
        (22, "#eff6ff", "#2563eb", "2 ou + termos?", "Fator comum", "ab + ac = a(b + c)"),
        (174, "#fff1f2", "#e11d48", "2 termos (a² − b²)", "Dif. quadrados", "(a + b)(a − b)"),
        (326, "#ecfdf5", "#059669", "3 termos", "TQP / Soma e Prod.", "x² + Sx + P"),
        (478, "#f5f3ff", "#7c3aed", "4 termos", "Agrupamento", "ax+ay+bx+by"),
    ]
    for x, bg, cor, tag, tit, fml in cards:
        b += f'<rect x="{x}" y="42" width="140" height="100" rx="10" fill="{bg}" stroke="{cor}" stroke-width="1.6"/>'
        b += f'<text x="{x + 70}" y="62" text-anchor="middle" font-family="{FONT}" font-size="9.5" font-weight="800" fill="#475569">{tag}</text>'
        b += f'<text x="{x + 70}" y="86" text-anchor="middle" font-family="{FONT}" font-size="11.5" font-weight="900" fill="{cor}">{tit}</text>'
        b += f'<text x="{x + 70}" y="114" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="800" fill="#0f172a">{fml}</text>'
    return _svg_wrap(640, 160, "Mapa de decisão das 4 técnicas de fatoração no 9º Ano", b)


def svg_9_c18() -> str:
    # 9º Ano Estatística: tabela de frequência + setores
    b = _header(640, "Tabela de Frequências e Gráfico de Setores (360° = 100%)")
    b += '<rect x="28" y="42" width="332" height="102" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'
    b += '<rect x="28" y="42" width="332" height="24" rx="8" fill="#1e3a8a"/>'
    b += '<text x="88" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#fff">Classe</text>'
    b += '<text x="172" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#fff">Freq. (f)</text>'
    b += '<text x="252" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#fff">Rel. (%)</text>'
    b += '<text x="326" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#fff">Ângulo</text>'
    rows = [("A", "10", "50%", "180°", "#059669"), ("B", "5", "25%", "90°", "#2563eb"), ("C", "5", "25%", "90°", "#f59e0b")]
    for i, (cl, fr, pc, ang, cor) in enumerate(rows):
        yy = 84 + i * 24
        b += f'<circle cx="52" cy="{yy - 4}" r="4.5" fill="{cor}"/>'
        b += f'<text x="92" y="{yy}" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="800" fill="#0f172a">{cl}</text>'
        b += f'<text x="172" y="{yy}" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="700" fill="#334155">{fr}</text>'
        b += f'<text x="252" y="{yy}" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="800" fill="{cor}">{pc}</text>'
        b += f'<text x="326" y="{yy}" text-anchor="middle" font-family="' + FONT + f'" font-size="10.5" font-weight="700" fill="#475569">{ang}</text>'
    # Pizza exata (180°, 90°, 90°)
    b += '<path d="M 488,92 L 488,46 A 46,46 0 0 1 488,138 Z" fill="#059669"/>'
    b += '<path d="M 488,92 L 488,138 A 46,46 0 0 1 442,92 Z" fill="#2563eb"/>'
    b += '<path d="M 488,92 L 442,92 A 46,46 0 0 1 488,46 Z" fill="#f59e0b"/>'
    b += '<text x="514" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#fff">50%</text>'
    b += '<text x="470" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#fff">25%</text>'
    b += '<text x="470" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#fff">25%</text>'
    b += '<text x="572" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#475569">Total: 20</text>'
    return _svg_wrap(640, 160, "Tabela de frequências convertida em gráfico de setores", b)


def svg_9_c21() -> str:
    # 9º Ano Contagem e Probabilidade: ordem importa?
    b = _header(640, "Análise Combinatória e Probabilidade: a ordem importa?")
    b += '<rect x="26" y="42" width="184" height="100" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>'
    b += '<text x="118" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1d4ed8">Ordem IMPORTA</text>'
    b += '<text x="118" y="88" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#0f172a">Arranjo / Permut.</text>'
    b += '<text x="118" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#1e40af">AB ≠ BA (pódio, senha)</text>'
    b += '<text x="118" y="128" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="800" fill="#475569">Pₙ = n! • PFC: m · n</text>'
    b += '<rect x="228" y="42" width="184" height="100" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>'
    b += '<text x="320" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">Ordem NÃO importa</text>'
    b += '<text x="320" y="88" text-anchor="middle" font-family="Georgia,serif" font-size="13.5" font-weight="900" fill="#0f172a">Combinação</text>'
    b += '<text x="320" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#5b21b6">AB = BA (equipes, duplas)</text>'
    b += '<text x="320" y="128" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="800" fill="#475569">Cₙ,ₚ = n! / (p!(n−p)!)</text>'
    b += '<rect x="430" y="42" width="184" height="100" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>'
    b += '<text x="522" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#047857">Probabilidade</text>'
    b += '<text x="522" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="900" fill="#0f172a">P(E) = n(E) / n(Ω)</text>'
    b += '<text x="522" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#065f46">P(A e B) = P(A) · P(B)</text>'
    return _svg_wrap(640, 158, "Comparação entre Arranjo, Permutação, Combinação e Probabilidade", b)


# =========================================================================
# MAPA COMPLETO: 73 CAPÍTULOS → DIAGRAMA SVG DEDICADO
# =========================================================================

DIAGRAMAS_POR_ID = {
    # 7º Ano (28 capítulos; 7ano-l01-cap-01 é o piloto manual preservado)
    "7ano-l01-cap-02": svg_7_c02,
    "7ano-l01-cap-03": svg_7_c03,
    "7ano-l01-cap-04": svg_7_c04,
    "7ano-l01-cap-05": svg_7_c05,
    "7ano-l01-geo-cap-01": svg_7_g01,
    "7ano-l02-cap-06": svg_7_c06,
    "7ano-l02-cap-07": svg_7_c07,
    "7ano-l02-cap-08": svg_7_c08,
    "7ano-l02-cap-09": svg_7_c09,
    "7ano-l02-geo-cap-02": svg_7_g02,
    "7ano-l03-cap-10": svg_7_c10,
    "7ano-l03-cap-11": svg_7_c11,
    "7ano-l03-geo-cap-03": svg_7_g03,
    "7ano-l04-cap-12": svg_7_c12,
    "7ano-l04-cap-13": svg_7_c13,
    "7ano-l04-geo-cap-04": svg_7_g04,
    "7ano-l05-cap-14": svg_7_c14,
    "7ano-l05-cap-15": svg_7_c15,
    "7ano-l05-cap-16": svg_7_c16,
    "7ano-l05-cap-17": svg_7_c17,
    "7ano-l05-cap-18": svg_7_c18,
    "7ano-l05-geo-cap-05": svg_7_g05,
    "7ano-l05-geo-cap-06": svg_7_g06,
    "7ano-l06-cap-18": svg_7_c18,
    "7ano-l06-cap-19": svg_7_c19,
    "7ano-l06-cap-20": svg_7_c20,
    "7ano-l06-geo-cap-07": svg_7_g07,

    # 8º Ano (22 capítulos)
    "8ano-l01-cap-01": svg_8_c01,
    "8ano-l01-cap-02": svg_8_c02,
    "8ano-l01-cap-03": svg_8_c03,
    "8ano-l01-cap-04": svg_8_c04,
    "8ano-l02-cap-05": svg_8_c05,
    "8ano-l02-cap-06": svg_8_c06,
    "8ano-l03-cap-07": svg_8_c07,
    "8ano-l03-cap-08": svg_8_c08,
    "8ano-l04-cap-09": svg_8_c09,
    "8ano-l04-cap-10": svg_8_c10,
    "8ano-l04-cap-11": svg_8_c11,
    "8ano-l05-cap-12": svg_8_c12,
    "8ano-l05-cap-13": svg_8_c13,
    "8ano-l05-cap-14": svg_8_c14,
    "8ano-l06-cap-15": svg_8_c15,
    "8ano-l06-cap-16": svg_8_c16,
    "8ano-l07-cap-17": svg_8_c17,
    "8ano-l07-cap-18": svg_8_c18,
    "8ano-l07-cap-19": svg_8_c19,
    "8ano-l08-cap-20": svg_8_c20,
    "8ano-l08-cap-21": svg_8_c21,
    "8ano-l09-cap-22": svg_8_c22,

    # 9º Ano (23 capítulos)
    "9ano-l01-cap-01": svg_9_c01,
    "9ano-l02-cap-02": svg_9_c02,
    "9ano-l02-cap-03": svg_9_c03,
    "9ano-l03-cap-04": svg_9_c04,
    "9ano-l03-cap-05": svg_9_c05,
    "9ano-l03-cap-06": svg_9_c06,
    "9ano-l04-cap-07": svg_9_c07,
    "9ano-l04-cap-08": svg_9_c08,
    "9ano-l05-cap-09": svg_9_c09,
    "9ano-l05-cap-10": svg_9_c10,
    "9ano-l05-cap-11": svg_9_c11,
    "9ano-l05-cap-12": svg_9_c12,
    "9ano-l06-cap-13": svg_9_c13,
    "9ano-l06-cap-14": svg_9_c14,
    "9ano-l07-cap-15": svg_9_c15,
    "9ano-l07-cap-16": svg_9_c16,
    "9ano-l07-cap-17": svg_9_c17,
    "9ano-l08-cap-18": svg_9_c18,
    "9ano-l08-cap-19": svg_9_c19,
    "9ano-l08-cap-20": svg_9_c20,
    "9ano-l08-cap-21": svg_9_c21,
    "9ano-l09-cap-22": svg_9_c22,
    "9ano-l09-cap-23": svg_9_c23,
}


def obter_diagrama_svg(mapa_id: str) -> str:
    fn = DIAGRAMAS_POR_ID.get(mapa_id)
    return fn() if fn else ""
