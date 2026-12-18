# -*- coding: utf-8 -*-
"""Formata notação matemática (frações verticais .frac, radicais .rad e expoentes <sup>)
em todas as páginas HTML do 7º Ano, preservando tags, scripts, estilos, SVGs, URLs e unidades.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "7ano"

def mk_frac(num, den, sign=""):
    num = num.strip()
    den = den.strip()
    if num.startswith("(") and num.endswith(")") and num.count("(") == 1:
        num = num[1:-1].strip()
    if den.startswith("(") and den.endswith(")") and den.count("(") == 1:
        den = den[1:-1].strip()
    return f'{sign}<span class="frac"><span class="num">{num}</span><span class="den">{den}</span></span>'

def mk_rad(inner):
    return f'<span class="rad"><span class="rad-val">{inner.strip()}</span></span>'

# Exact formula patterns (multi-token numerator/denominator)
COMPLEX_PATTERNS = [
    # √(a/b) or √(49/81)
    (re.compile(r'√\(\s*([−\-+]?)([0-9a-zA-Z]+)\s*/\s*([0-9a-zA-Z]+)\s*\)'),
     lambda m: mk_rad(mk_frac(m.group(2), m.group(3), m.group(1).replace('-', '−')))),
    # (B + b) · h / 2  or  (B + b)·h / 2
    (re.compile(r'\(\s*B\s*\+\s*b\s*\)\s*·\s*h\s*/\s*2'),
     lambda m: mk_frac('(B + b) · h', '2')),
    # (n − 2) · 180° / n
    (re.compile(r'\(\s*n\s*[−\-]\s*2\s*\)\s*·\s*180°\s*/\s*n'),
     lambda m: mk_frac('(n − 2) · 180°', 'n')),
    # (expr) / (expr)  e.g. (c − b) / a, (b · h)/2, (D · d) / 2, (x + y)/5, (x + 1)/2
    (re.compile(r'\(([^()]{1,22})\)\s*/\s*(\([^()]{1,16}\)|[0-9]+|[a-zA-Z])\b'),
     lambda m: mk_frac(m.group(1), m.group(2))),
    # √9 / √25 or √a / √b
    (re.compile(r'√([0-9a-zA-Z]+)\s*/\s*√([0-9a-zA-Z]+)'),
     lambda m: mk_frac(mk_rad(m.group(1)), mk_rad(m.group(2)))),
]

# Simple fractions: numeric (e.g. −3/4, 49/81, 1/2, +5/6) or whitelisted algebraic (a/b, c/d, x/2, p/100, etc.)
NUM_FRAC_RE = re.compile(r'(?<![0-9A-Za-zÀ-ÿ°ºª/])([−\-+]?)(\d{1,5})\s*/\s*(\d{1,5})(?![0-9A-Za-zÀ-ÿ°ºª/])')
ALG_VARS = {'a', 'b', 'c', 'd', 'x', 'y', 'n', 'p', 'q', 'k', 'm', 'r'}
ALG_FRAC_RE = re.compile(r'(?<![0-9A-Za-zÀ-ÿ/])([−\-+]?)([a-zA-Z])\s*/\s*(\d{1,4}|[a-zA-Z])(?![0-9A-Za-zÀ-ÿ/])')
EXPON_RE = re.compile(r'(\)|\d|[a-zA-Z])\^(\(?[−\-]?\d+|[a-zA-Z]\)?)')

def replace_num_frac(m):
    sign, num, den = m.group(1), m.group(2), m.group(3)
    # Ignore years like 2026/2027 or dates like 17/12
    if len(num) == 4 and num.startswith("20"):
        return m.group(0)
    sign = sign.replace('-', '−')
    return mk_frac(num, den, sign)

def replace_alg_frac(m):
    sign, num, den = m.group(1), m.group(2), m.group(3)
    # Skip units like m/s, L/h, g/L, s/n
    pair = f"{num}/{den}"
    if pair in ("m/s", "L/h", "g/L", "m/h", "s/n", "e/ou", "a/m", "p/m"):
        return m.group(0)
    # Only convert known mathematical variable fractions
    if num in ALG_VARS and (den.isdigit() or den in ALG_VARS):
        # Avoid single-letter Portuguese words like "a / b" only when it IS math (a/b, c/d, x/y, x/a, y/b, p/q, n/1, x/2, p/100)
        if num == 'a' and den not in ('b', 'c', 'd') and not den.isdigit():
            return m.group(0)
        if num == 'e' or den == 'e':
            return m.group(0)
        sign = sign.replace('-', '−')
        return mk_frac(num, den, sign)
    return m.group(0)

def replace_expon(m):
    base, exp = m.group(1), m.group(2).strip("()").replace("-", "−")
    return f"{base}<sup>{exp}</sup>"

def transform_text(text):
    if '/' not in text and '^' not in text:
        return text
    t = text
    for pat, fn in COMPLEX_PATTERNS:
        t = pat.sub(fn, t)
    t = NUM_FRAC_RE.sub(replace_num_frac, t)
    t = ALG_FRAC_RE.sub(replace_alg_frac, t)
    t = EXPON_RE.sub(replace_expon, t)
    return t

# Tokenize HTML preserving <script>, <style>, <svg>, <title>, comments, and tags
BLOCK_RE = re.compile(
    r'(<script\b[^>]*>[\s\S]*?</script>|<style\b[^>]*>[\s\S]*?</style>|<svg\b[^>]*>[\s\S]*?</svg>|<title\b[^>]*>[\s\S]*?</title>|<!--[\s\S]*?-->|<[^>]+>)',
    re.IGNORECASE
)

def process_html(html):
    parts = BLOCK_RE.split(html)
    in_body = False
    frac_depth = 0
    changed = 0
    out = []
    for part in parts:
        if not part:
            continue
        if part.startswith('<'):
            low = part.lower()
            if low.startswith('<body'):
                in_body = True
            elif low.startswith('</body'):
                in_body = False
            if 'class="frac"' in low or "class='frac'" in low:
                frac_depth += 1
            elif frac_depth > 0 and low.startswith('</span'):
                frac_depth = max(0, frac_depth - 1)
            out.append(part)
        else:
            if in_body and frac_depth == 0:
                new_part = transform_text(part)
                if new_part != part:
                    changed += 1
                out.append(new_part)
            else:
                out.append(part)
    return "".join(out), changed

if __name__ == "__main__":
    files = sorted(ROOT.rglob("*.html"))
    mod_files = 0
    total_blocks = 0
    for f in files:
        orig = f.read_text(encoding="utf-8")
        new_html, cnt = process_html(orig)
        if cnt > 0 and new_html != orig:
            f.write_text(new_html, encoding="utf-8")
            mod_files += 1
            total_blocks += cnt
            print(f"  ✓ {f.relative_to(ROOT)} ({cnt} trechos formatados)")
    print(f"\nConcluído: {mod_files}/{len(files)} páginas HTML atualizadas ({total_blocks} trechos matemáticos convertidos).")
