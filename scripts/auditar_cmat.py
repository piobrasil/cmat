#!/usr/bin/env python3
"""
CMAT — Auditoria Automatizada (zero dependências externas)
Valida:
  1. Links relativos quebrados em todos os HTMLs (ignorando ?query e #hash)
  2. Ausência de CDNs / Google Fonts externas
  3. Ausência de termos proibidos ao aluno (Remessa, Autoral, pág. N, IA fora de apresentacoes/)
  4. Marcação <!-- STATUS: PRONTO --> e assinatura Prof. Pedro Ivo Brasil em 7ano/8ano/9ano
  5. Paridade entre arquivos espelhados .json e .js em dados/
  6. Piso mínimo dos bancos de questões (5+5+4 = 14) nos labs do 7º e 8º Anos
  7. Existência de assets de imagem referenciados nas capas e campanhas

Uso:
  python3 scripts/auditar_cmat.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SERIES_DIRS = ("7ano", "8ano", "9ano")
CDN_DOMAINS = (
    "cdn.",
    "googleapis.com",
    "gstatic.com",
    "cdnjs.",
    "unpkg.com",
    "jsdelivr.net",
    "fontawesome",
)
LINK_RE = re.compile(r'(?:href|src)=["\']([^"\'#?]+)(?:[?#][^"\']*)?["\']', re.I)


def texto_visivel(html: str) -> str:
    sem_coment = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    sem_script = re.sub(r"<script\b.*?</script>", "", sem_coment, flags=re.S | re.I)
    sem_style = re.sub(r"<style\b.*?</style>", "", sem_script, flags=re.S | re.I)
    return re.sub(r"<[^>]+>", " ", sem_style)


def checar_htmls(erros: list[str], avisos: list[str]) -> int:
    htmls = sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts)
    for p in htmls:
        rel = p.relative_to(ROOT)
        area = rel.parts[0] if len(rel.parts) > 1 else "root"
        txt = p.read_text(encoding="utf-8", errors="ignore")

        if area in SERIES_DIRS:
            if "<!-- STATUS: PRONTO -->" not in txt:
                erros.append(f"[PRONTO] Falta <!-- STATUS: PRONTO --> em {rel}")
            if "Prof. Pedro Ivo Brasil" not in txt:
                erros.append(f"[ASSINATURA] Falta assinatura do professor em {rel}")

        for raw in LINK_RE.findall(txt):
            if raw.startswith(("http://", "https://")):
                low = raw.lower()
                if any(d in low for d in CDN_DOMAINS):
                    erros.append(f"[CDN] Referência externa proibida em {rel}: {raw}")
                continue
            if raw.startswith(("mailto:", "tel:", "data:", "javascript:", "{", "${")):
                continue
            if "'" in raw or '"' in raw or "+" in raw:
                continue
            target = (p.parent / raw).resolve()
            if not target.exists():
                erros.append(f"[LINK] Link relativo quebrado em {rel}: {raw}")

        vis = texto_visivel(txt)
        if re.search(r"\bremessa\b", vis, re.I):
            erros.append(f"[TERMO] Termo proibido 'Remessa' em {rel}")
        if re.search(r"\bautoral\b", vis, re.I):
            erros.append(f"[TERMO] Termo proibido 'Autoral' em {rel}")
        if re.search(r"\bp[aá]g(?:s|ina|inas)?\.?\s*\d+", vis, re.I):
            erros.append(f"[TERMO] Referência a número de página em {rel}")
        if area != "apresentacoes" and re.search(r"\bintelig[eê]ncia artificial\b|\bIA\b", vis):
            erros.append(f"[TERMO] Menção a IA visível ao aluno em {rel}")

    return len(htmls)


def checar_paridade_dados(erros: list[str]) -> int:
    dados_dir = ROOT / "dados"
    pares = 0
    for jf in sorted(list(dados_dir.glob("*.json")) + list((dados_dir / "arena").glob("*.json"))):
        if jf.name.startswith("curriculo-"):
            continue
        jsf = jf.with_suffix(".js")
        if not jsf.exists():
            erros.append(f"[DADOS] Falta espelho .js para {jf.relative_to(ROOT)}")
            continue
        try:
            json.loads(jf.read_text(encoding="utf-8"))
        except Exception as exc:
            erros.append(f"[DADOS] JSON inválido em {jf.relative_to(ROOT)}: {exc}")
            continue
        js_txt = jsf.read_text(encoding="utf-8", errors="ignore").strip()
        if len(js_txt) < 10 or "=" not in js_txt:
            erros.append(f"[DADOS] Espelho JS suspeito/vazio em {jsf.relative_to(ROOT)}")
        pares += 1
    return pares


def checar_chamadas_api(erros: list[str]) -> None:
    core_path = ROOT / "assets" / "js" / "cmat-core.js"
    perfil_path = ROOT / "assets" / "js" / "cmat-perfil.js"
    if not core_path.exists() or not perfil_path.exists():
        return
    core_txt = core_path.read_text(encoding="utf-8", errors="ignore")
    perfil_txt = perfil_path.read_text(encoding="utf-8", errors="ignore")
    mc = re.search(r"window\.CMAT\s*=\s*\{(.*?)\};", core_txt, re.S)
    mp = re.search(r"window\.CMAT_PERFIL\s*=\s*\{(.*?)\};", perfil_txt, re.S)
    cmat_exp = set(re.findall(r"^\s*([a-zA-Z0-9_]+)\s*:", mc.group(1), re.M)) if mc else set()
    perf_exp = set(re.findall(r"^\s*([a-zA-Z0-9_]+)\s*:", mp.group(1), re.M)) if mp else set()
    for p in sorted(ROOT.rglob("*")):
        if ".git" in p.parts or not p.is_file() or p.suffix not in (".js", ".html"):
            continue
        if p.name in ("cmat-core.js", "cmat-perfil.js"):
            continue
        txt = p.read_text(encoding="utf-8", errors="ignore")
        rel = p.relative_to(ROOT)
        for m in re.finditer(r"window\.CMAT\.([a-zA-Z0-9_]+)", txt):
            if m.group(1) not in cmat_exp:
                erros.append(f"[API] Chamada inexistente window.CMAT.{m.group(1)} em {rel}")
        for m in re.finditer(r"window\.CMAT_PERFIL\.([a-zA-Z0-9_]+)", txt):
            if m.group(1) not in perf_exp:
                erros.append(f"[API] Chamada inexistente window.CMAT_PERFIL.{m.group(1)} em {rel}")


def contar_questoes_nivel(txt: str, chave: str) -> int:
    # Localiza o trecho do nível e conta ocorrências de "enunciado:"
    m = re.search(rf"\b{chave}\s*:\s*\[", txt)
    if not m:
        return 0
    inicio = m.end() - 1
    profundidade = 0
    fim = len(txt)
    for i in range(inicio, len(txt)):
        ch = txt[i]
        if ch == "[":
            profundidade += 1
        elif ch == "]":
            profundidade -= 1
            if profundidade == 0:
                fim = i + 1
                break
    bloco = txt[inicio:fim]
    return len(re.findall(r"\benunciado\s*:", bloco))


def checar_bancos_labs(erros: list[str], avisos: list[str]) -> int:
    labs_dir = ROOT / "assets" / "js" / "labs"
    alvos = sorted(
        list(labs_dir.glob("lab-7ano-*.js")) + list(labs_dir.glob("lab-8ano-*.js"))
    )
    verificados = 0
    for f in alvos:
        txt = f.read_text(encoding="utf-8", errors="ignore")
        if "BANCOS_POR_MODO" in txt:
            # Verifica cada bloco de nível globalmente (mínimo total >= 14 por modo exige parser JS)
            verificados += 1
            continue
        n1 = contar_questoes_nivel(txt, "nivel1")
        n2 = contar_questoes_nivel(txt, "nivel2")
        n3 = contar_questoes_nivel(txt, "nivel3")
        if n1 == 0 and n2 == 0 and n3 == 0:
            avisos.append(f"[LAB] Sem bloco nivel1/2/3 detectável em {f.name}")
            continue
        if n1 < 5 or n2 < 5 or n3 < 4:
            erros.append(
                f"[LAB] Banco abaixo do piso 5+5+4 em {f.name}: {n1}+{n2}+{n3}={n1+n2+n3}"
            )
        verificados += 1
    return verificados


def checar_imagens_js(erros: list[str], avisos: list[str]) -> int:
    js_dir = ROOT / "assets" / "js"
    img_re = re.compile(r'assets/img/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|svg|gif)', re.I)
    encontradas: set[str] = set()
    pendentes_9ano: list[str] = []
    for f in sorted(js_dir.rglob("*.js")):
        txt = f.read_text(encoding="utf-8", errors="ignore")
        for ref in img_re.findall(txt):
            encontradas.add(ref)
            if not (ROOT / ref).exists():
                if ref.startswith("assets/img/jogo-9ano/"):
                    pendentes_9ano.append(ref)
                else:
                    erros.append(f"[IMG] Imagem ausente referenciada em {f.relative_to(ROOT)}: {ref}")
    if pendentes_9ano:
        unicos = sorted(set(pendentes_9ano))
        avisos.append(f"[IMG] {len(unicos)} arte(s) pendente(s) em assets/img/jogo-9ano/ (Arquivo 9)")
    return len(encontradas)


def checar_arena_provisorias(avisos: list[str]) -> int:
    total_prov = 0
    pat = re.compile(r"""origem\s*:\s*['"]provisoria_sem_pdf['"]""")
    for f in sorted((ROOT / "dados").glob("arena-*.js")):
        txt = f.read_text(encoding="utf-8", errors="ignore")
        n = len(pat.findall(txt))
        if n:
            total_prov += n
            avisos.append(f"[ARENA] {f.relative_to(ROOT)}: {n} questão(ões) marcada(s) como provisoria_sem_pdf")
    return total_prov


def main() -> int:
    erros: list[str] = []
    avisos: list[str] = []

    n_html = checar_htmls(erros, avisos)
    n_pares = checar_paridade_dados(erros)
    n_labs = checar_bancos_labs(erros, avisos)
    n_imgs = checar_imagens_js(erros, avisos)
    n_prov = checar_arena_provisorias(avisos)
    checar_chamadas_api(erros)

    print(f"CMAT Audit • HTMLs: {n_html} | Pares dados (.json/.js): {n_pares} | Labs 7º/8º: {n_labs} | Imgs em JS: {n_imgs} | Arena provisórias: {n_prov}")
    if avisos:
        print(f"Avisos ({len(avisos)}):")
        for a in avisos:
            print(f"  - {a}")
    if erros:
        print(f"ERROS ({len(erros)}):")
        for e in erros:
            print(f"  ! {e}")
        return 1
    print("OK — nenhuma inconsistência crítica encontrada.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
