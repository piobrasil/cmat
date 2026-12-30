#!/usr/bin/env python3
"""
CMAT — Gerador Automático de Mapas Mentais Interativos (100% Offline)
Extrai conceitos reais (títulos, fórmulas, .frac, sup/sub, notas, exemplos e
alertas) diretamente da aba "1. Síntese Teórica" de cada módulo existente em
7º, 8º e 9º Anos.

Protege integralmente o piloto manual 7ano/livro-1/mapa-cap-01.html e
assets/js/mapas/mapa-7ano-cap-01.js (e qualquer arquivo marcado com
<!-- MAPA-MANUAL -->).

Uso:
  python3 CMAT_2027/scripts/gerar_mapas_mentais.py
"""
from __future__ import annotations

import html as html_mod
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from diagramas_mapas_svg import obter_diagrama_svg
from essencias_mapas import obter_essencia_html_e_texto

ROOT = Path(__file__).resolve().parent.parent  # CMAT_2027/
DADOS_DIR = ROOT / "dados"
MAPAS_JS_DIR = ROOT / "assets" / "js" / "mapas"

SERIES = [
    ("7ano", "7º Ano"),
    ("8ano", "8º Ano"),
    ("9ano", "9º Ano"),
]

CORES = ["azul", "verde", "roxo", "ambar", "ciano", "rosa"]

# Pilotos artesanais protegidos contra sobrescrita
PROTEGIDOS_HTML = {
    "7ano/livro-1/mapa-cap-01.html",
}
PROTEGIDOS_JS = {
    "assets/js/mapas/mapa-7ano-cap-01.js",
}

VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}

KEYWORDS_ARVORE = (
    "opera", "equa", "teorema", "potenc", "radic", "express", "fator",
    "produtos not", "bask", "bhask", "pitágor", "pitagor", "tales", "calcul",
    "cálcul", "volume", "área", "area", "perímetr", "perimetr", "trigonometr",
    "razões trig", "razoes trig", "polin", "sistemas", "regra", "mmc", "mdc",
    "constru", "ângulo", "angulo", "medida", "porcent",
)

KEYWORDS_FLUXO = (
    "conjunto", "classific", "estat", "probabil", "contag", "funç", "func",
    "políg", "polig", "quadril", "triâng", "triang", "simetr", "transform",
    "circunf", "cír", "cir", "razão", "razao", "propor", "semelhan",
    "gráfic", "grafic", "plano cart", "irracion", "reais", "racion",
)


class Node:
    __slots__ = ("tag", "attrs", "children", "text")

    def __init__(self, tag: str, attrs: dict[str, str], text: str = ""):
        self.tag = tag
        self.attrs = attrs
        self.children: list[Node] = []
        self.text = text

    def has_class(self, cls: str) -> bool:
        raw = self.attrs.get("class", "")
        return cls in raw.split()

    def inner_html(self) -> str:
        if self.tag == "#text":
            return html_mod.escape(self.text, quote=False)
        return "".join(ch.outer_html() for ch in self.children)

    def outer_html(self) -> str:
        if self.tag == "#text":
            return html_mod.escape(self.text, quote=False)
        attr_str = ""
        for k, v in self.attrs.items():
            # Mantém apenas atributos seguros/úteis de estilo semântico
            if k in ("class", "style"):
                attr_str += f' {k}="{html_mod.escape(v, quote=True)}"'
        if self.tag in VOID_TAGS:
            return f"<{self.tag}{attr_str}/>"
        return f"<{self.tag}{attr_str}>{self.inner_html()}</{self.tag}>"

    def text_content(self) -> str:
        if self.tag == "#text":
            return self.text
        if self.tag == "span" and self.has_class("frac"):
            num_el = self.find_first(lambda n: n.has_class("num"))
            den_el = self.find_first(lambda n: n.has_class("den"))
            num_t = limpar_espacos(num_el.text_content()) if num_el else ""
            den_t = limpar_espacos(den_el.text_content()) if den_el else ""
            if num_t and den_t:
                ns = f"({num_t})" if any(op in num_t for op in ("+", "−", " - ", " ")) and not (num_t.startswith("(") and num_t.endswith(")")) else num_t
                ds = f"({den_t})" if any(op in den_t for op in ("+", "−", " - ", " ")) and not (den_t.startswith("(") and den_t.endswith(")")) else den_t
                return f"{ns}/{ds}"
        if self.tag == "sup":
            mapa_sup = str.maketrans("0123456789+-−=()n", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿ")
            inner = "".join(ch.text_content() for ch in self.children).strip()
            if inner and all(c in "0123456789+-−=()n" for c in inner):
                return inner.translate(mapa_sup)
            return f"^{inner}" if inner else ""
        if self.tag == "sub":
            mapa_sub = str.maketrans("0123456789+-−=()", "₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎")
            inner = "".join(ch.text_content() for ch in self.children).strip()
            if inner and all(c in "0123456789+-−=()" for c in inner):
                return inner.translate(mapa_sub)
            return f"_{inner}" if inner else ""
        return "".join(ch.text_content() for ch in self.children)

    def find_all(self, pred) -> list[Node]:
        out: list[Node] = []
        if self.tag != "#text" and pred(self):
            out.append(self)
        for ch in self.children:
            out.extend(ch.find_all(pred))
        return out

    def find_first(self, pred) -> Node | None:
        if self.tag != "#text" and pred(self):
            return self
        for ch in self.children:
            found = ch.find_first(pred)
            if found is not None:
                return found
        return None


class MiniDOMParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", {})
        self.stack: list[Node] = [self.root]

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        node = Node(t, {k.lower(): (v or "") for k, v in attrs})
        self.stack[-1].children.append(node)
        if t not in VOID_TAGS:
            self.stack.append(node)

    def handle_endtag(self, tag):
        t = tag.lower()
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == t:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if data:
            self.stack[-1].children.append(Node("#text", {}, text=data))


def limpar_espacos(s: str) -> str:
    return re.sub(r"\s+", " ", s or "").strip()


def limpar_html_inline(s: str) -> str:
    s = re.sub(r"\s+", " ", s or "").strip()
    # Remove eventuais tags interativas ou estilos redundantes
    s = re.sub(r"</?(?:div|section|p|article|h\d)\b[^>]*>", "", s, flags=re.I)
    return s.strip()


def truncar_texto(s: str, limite: int) -> str:
    s = limpar_espacos(s)
    if len(s) <= limite:
        return s
    corte = s[: limite - 1].rsplit(" ", 1)[0]
    return (corte if len(corte) >= limite // 2 else s[: limite - 1]).rstrip(".,;:") + "…"


def sanitizar_termos(s: str) -> str:
    # Evita termos proibidos por REGRAS_CMAT.md em textos gerados
    s = re.sub(r"\bremessas?\b", "", s, flags=re.I)
    s = re.sub(r"\bautoral\b", "", s, flags=re.I)
    s = re.sub(r"\bp[aá]g(?:s|ina|inas)?\.?\s*\d+", "", s, flags=re.I)
    return limpar_espacos(s) if "<" not in s else re.sub(r"\s+", " ", s).strip()


def eh_titulo_exercicio_guiado(titulo: str, kicker: str) -> bool:
    comb = (titulo + " " + kicker).lower()
    return (
        "exercício guiado" in comb
        or "exercicio guiado" in comb
        or "passo a passo" in comb
        or "exemplo resolvido" in comb
        or "questão guiada" in comb
        or "atividade guiada" in comb
        or "prática guiada" in comb
        or "pratica guiada" in comb
    )


def extrair_cards_modulo(caminho: Path) -> list[dict]:
    if not caminho.exists():
        return []
    raw = caminho.read_text(encoding="utf-8", errors="ignore")
    parser = MiniDOMParser()
    parser.feed(raw)

    sintese = parser.root.find_first(
        lambda n: n.tag == "section" and n.attrs.get("data-panel") == "sintese"
    )
    if sintese is None:
        return []

    cards_nodes = sintese.find_all(
        lambda n: n.tag == "div"
        and n.has_class("card")
        and not n.has_class("card-revisao-inicial")
    )

    resultados: list[dict] = []
    for card in cards_nodes:
        k_node = card.find_first(lambda n: n.has_class("kicker"))
        t_node = card.find_first(lambda n: n.tag in ("h2", "h3") and n.has_class("card-title"))
        if t_node is None:
            continue
        kicker_txt = sanitizar_termos(limpar_espacos(k_node.text_content() if k_node else ""))
        titulo_txt = sanitizar_termos(limpar_espacos(t_node.text_content()))
        if not titulo_txt or eh_titulo_exercicio_guiado(titulo_txt, kicker_txt):
            continue
        # Ignora cards que tenham botão revelar-passo (exercícios guiados disfarçados)
        if card.find_first(lambda n: n.attrs.get("id") == "btn-revelar-passo"):
            continue

        titulo_html = sanitizar_termos(limpar_html_inline(t_node.inner_html()))

        # Descrição (primeiro p.text-sec)
        p_node = card.find_first(lambda n: n.tag == "p" and n.has_class("text-sec"))
        resumo_html = ""
        if p_node:
            resumo_html = sanitizar_termos(limpar_html_inline(p_node.inner_html()))
            # Se for muito longo, mantém versão enxuta no painel
            if len(limpar_espacos(p_node.text_content())) > 240:
                resumo_html = html_mod.escape(truncar_texto(p_node.text_content(), 210))

        # Fórmula + nota
        fbox = card.find_first(lambda n: n.has_class("formula-box"))
        formula_html = ""
        formula_txt = ""
        nota_html = ""
        if fbox:
            expr = fbox.find_first(lambda n: n.has_class("m-expr"))
            if expr:
                formula_html = sanitizar_termos(limpar_html_inline(expr.outer_html()))
                formula_txt = sanitizar_termos(limpar_espacos(expr.text_content()))
            else:
                # Fallback: primeiro strong ou texto antes da nota
                nota_el = fbox.find_first(lambda n: n.has_class("formula-nota"))
                if nota_el is None:
                    f_raw = limpar_html_inline(fbox.inner_html())
                    if len(limpar_espacos(fbox.text_content())) <= 180:
                        formula_html = sanitizar_termos(f_raw)
                        formula_txt = sanitizar_termos(limpar_espacos(fbox.text_content()))
            nota_el = fbox.find_first(lambda n: n.has_class("formula-nota"))
            if nota_el:
                nota_html = sanitizar_termos(limpar_html_inline(nota_el.inner_html()))

        # Exemplo / Atenção
        ebox = card.find_first(lambda n: n.has_class("exemplo-box"))
        exemplo_html = ""
        atencao_html = ""
        if ebox:
            eb_txt = sanitizar_termos(limpar_espacos(ebox.text_content()))
            eb_html = sanitizar_termos(limpar_html_inline(ebox.inner_html()))
            # Remove rótulo inicial duplicado ("Exemplo:", "Atenção:", etc.)
            if re.match(r"^\s*(?:aten[çc][ãa]o|cuidado|importante|alerta|dica|erro comum)\b", eb_txt, re.I):
                atencao_html = re.sub(
                    r"^\s*<strong>\s*(?:Aten[çc][ãa]o|Cuidado|Importante|Alerta|Dica|Erro comum)[^<]*</strong>\s*",
                    "",
                    eb_html,
                    flags=re.I,
                )
            else:
                exemplo_html = re.sub(
                    r"^\s*<strong>\s*Exemplos?(?:\s+pr[áa]ticos?)?:?\s*</strong>\s*",
                    "",
                    eb_html,
                    flags=re.I,
                )

        # Se não houve atencao explícita, usa formula-nota (muito rica em dicas/restrições!)
        if not atencao_html and nota_html:
            atencao_html = nota_html

        # Chip curto para aparecer diretamente no card do mapa (sem saturar!)
        chip_html = ""
        if formula_html and len(formula_txt) <= 44 and "<span class=\"frac\"" not in formula_html:
            chip_html = formula_html
        elif formula_html and len(formula_txt) <= 28:
            # Permite fração vertical somente quando a expressão é bem curta
            chip_html = formula_html
        elif kicker_txt and len(kicker_txt) <= 32:
            chip_html = html_mod.escape(kicker_txt)
        elif formula_txt:
            chip_html = html_mod.escape(truncar_texto(formula_txt, 32))

        resultados.append({
            "kicker": kicker_txt,
            "titulo_txt": titulo_txt,
            "titulo_html": titulo_html,
            "resumo_html": resumo_html,
            "formula_html": formula_html,
            "formula_txt": formula_txt,
            "exemplo_html": exemplo_html,
            "atencao_html": atencao_html,
            "chip_html": chip_html,
        })

    return resultados


def escolher_layout(titulo_cap: str, n_ramos: int, ultimo_layout: str | None) -> str:
    low = titulo_cap.lower()
    if any(k in low for k in KEYWORDS_ARVORE):
        preferido = "arvore"
    elif any(k in low for k in KEYWORDS_FLUXO):
        preferido = "fluxo" if n_ramos >= 3 else "arvore"
    else:
        preferido = "radial" if n_ramos >= 4 else "arvore"

    # Evita repetição monótona em capítulos consecutivos
    ordem = ["radial", "arvore", "fluxo"]
    if preferido == ultimo_layout:
        # Tenta manter radial quando houver >= 4 ramos, senão alterna arvore <-> fluxo
        candidatos = [c for c in ordem if c != ultimo_layout]
        if n_ramos < 4 and "radial" in candidatos:
            candidatos.remove("radial")
            candidatos.append("radial")
        preferido = candidatos[0]
    return preferido


def construir_ramos(cap: dict, serie: str) -> list[dict]:
    blocos = cap.get("blocos") or []
    grupos_modulos: list[list[tuple[dict, list[dict]]]] = []

    pares = []
    for bl in blocos:
        caminho = ROOT / bl["arquivo"]
        cards = extrair_cards_modulo(caminho)
        pares.append((bl, cards))

    # Caso especial: capítulo com apenas 1 módulo → promove cada card a ramo principal
    if len(pares) == 1:
        bl, cards = pares[0]
        ramos = []
        selecionados = cards[:6]
        if not selecionados:
            selecionados = [{
                "kicker": bl.get("trilha_modulos") or "Módulo",
                "titulo_txt": bl.get("titulo", cap["titulo"]),
                "titulo_html": html_mod.escape(bl.get("titulo", cap["titulo"])),
                "resumo_html": html_mod.escape(bl.get("subtitulo_curto", "")),
                "formula_html": "",
                "formula_txt": "",
                "exemplo_html": "",
                "atencao_html": "",
                "chip_html": "",
            }]
        metade = (len(selecionados) + 1) // 2
        for i, c in enumerate(selecionados):
            ramos.append({
                "id": f"ramo-{i + 1}",
                "lado": "esquerda" if i < metade else "direita",
                "cor": CORES[i % len(CORES)],
                "rotuloCurto": c["kicker"] or bl.get("trilha_modulos") or "Conceito",
                "tituloHtml": c["titulo_html"],
                "tituloTexto": c["titulo_txt"],
                "resumoCurto": limpar_espacos(c["formula_txt"] or re.sub(r"<[^>]+>", "", c["resumo_html"])),
                "descricaoHtml": c["resumo_html"],
                "formulaHtml": c["formula_html"],
                "exemploHtml": c["exemplo_html"],
                "atencaoHtml": c["atencao_html"],
                "moduloLink": {
                    "arquivo": bl["arquivo"],
                    "rotulo": f"Abrir {bl.get('rotulo_modulos', 'módulo')}",
                },
                "subnos": [],
            })
        return ramos

    # Se houver mais de 6 módulos, agrupa em até 6 ramos equilibrados
    if len(pares) <= 6:
        grupos_modulos = [[p] for p in pares]
    else:
        n = len(pares)
        alvo = 6
        q, r = divmod(n, alvo)
        idx = 0
        for g in range(alvo):
            tam = q + (1 if g < r else 0)
            grupos_modulos.append(pares[idx : idx + tam])
            idx += tam

    ramos: list[dict] = []
    metade = (len(grupos_modulos) + 1) // 2

    for g_idx, grupo in enumerate(grupos_modulos):
        bl0 = grupo[0][0]
        if len(grupo) == 1:
            rotulo_curto = bl0.get("trilha_modulos") or bl0.get("rotulo_modulos") or f"Parte {g_idx + 1}"
            titulo_ramo = bl0.get("titulo") or rotulo_curto
            raw_sub = limpar_espacos(bl0.get("subtitulo_curto") or "")
            if raw_sub.endswith(("...", "…")) and bl0.get("assuntos"):
                full_ass = limpar_espacos(" • ".join(str(a) for a in bl0["assuntos"] if str(a).strip()))
                if full_ass and not full_ass.endswith(("...", "…")):
                    raw_sub = full_ass.replace("; ", " • ")
            resumo_curto = raw_sub
        else:
            bl_fim = grupo[-1][0]
            nums_ini = bl0.get("modulos") or []
            nums_fim = bl_fim.get("modulos") or []
            if nums_ini and nums_fim:
                rotulo_curto = f"Módulos {nums_ini[0]}–{nums_fim[-1]}"
            else:
                rotulo_curto = f"Bloco {g_idx + 1}"
            titulo_ramo = bl0.get("titulo") or rotulo_curto
            if len(grupo) == 2 and grupo[1][0].get("titulo"):
                t2 = grupo[1][0]["titulo"]
                if len(titulo_ramo) + len(t2) <= 38:
                    titulo_ramo = f"{titulo_ramo} e {t2}"
            resumo_curto = limpar_espacos(
                " • ".join(p[0].get("titulo", "") for p in grupo if p[0].get("titulo"))
            )

        # Coleta sub-nós (máximo 4 por ramo para manter o mapa limpo!)
        candidatos_sub: list[tuple[dict, dict]] = []
        for bl_item, cards_item in grupo:
            for c_item in cards_item:
                candidatos_sub.append((bl_item, c_item))

        if len(candidatos_sub) > 4:
            # Mantém cobertura de todos os módulos do grupo ao selecionar até 4 cards
            escolhidos: list[tuple[dict, dict]] = []
            # 1º passe: primeiro card de cada módulo
            for bl_item, cards_item in grupo:
                if cards_item and len(escolhidos) < 4:
                    escolhidos.append((bl_item, cards_item[0]))
            # 2º passe: completa até 4 com os restantes mais informativos
            ja = {id(x[1]) for x in escolhidos}
            for item in candidatos_sub:
                if len(escolhidos) >= 4:
                    break
                if id(item[1]) not in ja:
                    escolhidos.append(item)
            candidatos_sub = escolhidos

        subnos = []
        for s_idx, (bl_s, c_s) in enumerate(candidatos_sub):
            subnos.append({
                "id": f"r{g_idx + 1}-s{s_idx + 1}",
                "rotuloModulo": bl_s.get("trilha_modulos") or bl_s.get("rotulo_modulos") or "",
                "tituloHtml": c_s["titulo_html"],
                "chipHtml": c_s["chip_html"],
                "resumoHtml": c_s["resumo_html"],
                "formulaHtml": c_s["formula_html"],
                "exemploHtml": c_s["exemplo_html"],
                "atencaoHtml": c_s["atencao_html"],
                "moduloLink": {
                    "arquivo": bl_s["arquivo"],
                    "rotulo": f"Abrir {bl_s.get('rotulo_modulos', 'módulo')}",
                },
            })

        # Fallback caso o módulo não tenha cards extraíveis
        primeiro_card = candidatos_sub[0][1] if candidatos_sub else None
        desc_ramo = (
            primeiro_card["resumo_html"]
            if primeiro_card and primeiro_card["resumo_html"]
            else html_mod.escape(bl0.get("subtitulo_curto") or titulo_ramo)
        )
        formula_ramo = primeiro_card["formula_html"] if primeiro_card else ""
        exemplo_ramo = primeiro_card["exemplo_html"] if primeiro_card else ""
        atencao_ramo = primeiro_card["atencao_html"] if primeiro_card else ""

        if resumo_curto.endswith(("...", "…")) and candidatos_sub:
            titulos_limpos = [c_s["titulo_txt"] for _, c_s in candidatos_sub if c_s.get("titulo_txt")]
            if titulos_limpos:
                resumo_curto = " • ".join(titulos_limpos)

        ramos.append({
            "id": f"ramo-{g_idx + 1}",
            "lado": "esquerda" if g_idx < metade else "direita",
            "cor": CORES[g_idx % len(CORES)],
            "rotuloCurto": rotulo_curto,
            "tituloHtml": html_mod.escape(titulo_ramo),
            "tituloTexto": titulo_ramo,
            "resumoCurto": resumo_curto,
            "descricaoHtml": desc_ramo,
            "formulaHtml": formula_ramo,
            "exemploHtml": exemplo_ramo,
            "atencaoHtml": atencao_ramo,
            "moduloLink": {
                "arquivo": bl0["arquivo"],
                "rotulo": f"Abrir {bl0.get('rotulo_modulos', 'módulo')}",
            },
            "subnos": subnos,
        })

    return ramos


def gerar_html_pagina(serie: str, serie_label: str, livro_num: int, cap: dict, mapa_rel: str, js_rel: str) -> str:
    cap_num = cap["numero"]
    cap_titulo = cap["titulo"]
    comp = cap.get("componente", "")
    ref_oficial = cap.get("referencia_oficial", f"Livro {livro_num} • Cap. {cap_num}")
    badge_sec = (
        f"Síntese Visual • {html_mod.escape(comp)} • Capítulo {cap_num}"
        if comp
        else f"Síntese Visual • Capítulo {cap_num}"
    )
    href_home = "../../index.html" if serie == "9ano" else "../index.html"
    return f"""<!-- STATUS: PRONTO -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CMAT — Mapa Mental • Capítulo {cap_num} ({html_mod.escape(cap_titulo)})</title>
  <link rel="stylesheet" href="../../assets/css/cmat.css" />
  <link rel="stylesheet" href="../../assets/css/cmat-mapa.css" />
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
  <link rel="icon" type="image/png" href="../../favicon.png" />
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png" />
</head>
<body data-base="../../" data-serie="{serie}" data-pagina="{mapa_rel}">

  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação" title="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="brand-group">
        <a href="{href_home}" class="brand-link" title="Início — CMAT {serie_label}">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.4" r="1.85" fill="currentColor" stroke="none"></circle><path d="M9.8 8.9L4.2 18.8M14.2 8.9L19.8 18.8" stroke-width="2.35"></path><path d="M7.3 14.3a7.9 7.9 0 0 0 9.4 0" stroke-width="1.85"></path></svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>
        <span class="trilha-sep" aria-hidden="true">|</span>
        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">
          <span>{serie_label}</span><span>›</span><span>Livro {livro_num}</span><span>›</span><strong>Mapa Mental • Cap. {cap_num}</strong>
        </nav>
      </div>
    </div>
    <button id="btn-projetor" class="btn-projetor" type="button" title="Amplia a tipografia e ativa tela cheia para projeção em sala">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>
      <span id="lbl-projetor">Modo Projetor</span>
    </button>
  </header>

  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — {serie_label}">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">CMAT • {serie_label}</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">Livro {livro_num} • Cap. {cap_num} — {html_mod.escape(cap_titulo)}</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>
    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • {serie_label}</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>

  <main>
    <div class="container">
      <section class="mapa-header">
        <div class="badges">
          <span class="badge badge-blue">{html_mod.escape(ref_oficial)}</span>
          <span class="badge badge-green">{badge_sec}</span>
        </div>
        <div class="mapa-header-topo">
          <div>
            <h1 class="tela-titulo">Mapa Mental • {html_mod.escape(cap_titulo)}</h1>
            <p class="mapa-subtitulo">Síntese visual do Capítulo {cap_num} antes da revisão e dos jogos: clique em cada conceito para rever a regra, um exemplo e pontos de atenção.</p>
          </div>
        </div>
      </section>

      <div id="cmat-mapa-root"></div>
    </div>
  </main>

  <div id="modal-info-fundo" class="modal-fundo">
    <div id="modal-info-caixa" class="modal-caixa" role="dialog" aria-modal="true">
      <span class="kicker" id="modal-info-kicker">Informação</span>
      <h3 class="card-title" id="modal-info-titulo" style="font-size: 1.15rem;">Título</h3>
      <div id="modal-info-corpo" class="text-sec" style="margin: 0.75rem 0 1.25rem; display: flex; flex-direction: column; gap: 0.6rem;"></div>
      <div style="display: flex; justify-content: flex-end;">
        <button id="btn-fechar-info" type="button" class="btn btn-blue">Entendido</button>
      </div>
    </div>
  </div>

  <div id="aviso-flutuante" class="aviso-flutuante" role="status" aria-live="polite"></div>

  <footer>
    CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>
  </footer>

  <script src="../../dados/estrutura-{serie}.js"></script>
  <script src="../../assets/js/cmat-core.js"></script>
  <script src="../../assets/js/cmat-perfil.js"></script>
  <script src="../../{js_rel}"></script>
  <script src="../../assets/js/cmat-mapa-engine.js"></script>
</body>
</html>
"""


def main() -> None:
    MAPAS_JS_DIR.mkdir(parents=True, exist_ok=True)
    total_gerados = 0
    total_protegidos = 0
    dist_layouts = {"radial": 0, "arvore": 0, "fluxo": 0}

    for serie, serie_label in SERIES:
        json_path = DADOS_DIR / f"estrutura-{serie}.json"
        js_path = DADOS_DIR / f"estrutura-{serie}.js"
        estrutura = json.loads(json_path.read_text(encoding="utf-8"))
        ultimo_layout: str | None = "radial" if serie == "7ano" else None

        for livro in estrutura["livros"]:
            livro_num = livro["numero"]
            for cap in livro["capitulos"]:
                rev = cap.get("revisao") or {}
                rev_arq = rev.get("arquivo", "")
                if not rev_arq:
                    continue
                cap_num = cap["numero"]
                comp = cap.get("componente", "")
                eh_geo = ("revisao-geo-" in rev_arq) or (comp == "Geometria")

                mapa_rel = rev_arq.replace("revisao-", "mapa-", 1)
                prefixo_geo = "geo-" if eh_geo else ""
                js_name = f"mapa-{serie}-l{livro_num:02d}-{prefixo_geo}cap-{cap_num:02d}.js"
                if mapa_rel in PROTEGIDOS_HTML:
                    js_name = "mapa-7ano-cap-01.js"
                js_rel = f"assets/js/mapas/{js_name}"

                # Atualiza entrada cap["mapa"] antes de checar proteção
                cap_novo = {}
                inserido = False
                for k, v in cap.items():
                    if k == "mapa":
                        continue
                    if k == "revisao":
                        cap_novo["mapa"] = {
                            "id": f"mapa-{prefixo_geo}cap-{cap_num:02d}",
                            "arquivo": mapa_rel,
                            "titulo": f"Mapa Mental — Cap. {cap_num}",
                            "status": "pronto",
                        }
                        inserido = True
                    cap_novo[k] = v
                if not inserido:
                    cap_novo["mapa"] = {
                        "id": f"mapa-{prefixo_geo}cap-{cap_num:02d}",
                        "arquivo": mapa_rel,
                        "titulo": f"Mapa Mental — Cap. {cap_num}",
                        "status": "pronto",
                    }
                cap.clear()
                cap.update(cap_novo)

                html_file = ROOT / mapa_rel
                js_file = ROOT / js_rel

                if mapa_rel in PROTEGIDOS_HTML or js_rel in PROTEGIDOS_JS:
                    total_protegidos += 1
                    dist_layouts["radial"] += 1
                    ultimo_layout = "radial"
                    continue
                if html_file.exists() and "<!-- MAPA-MANUAL -->" in html_file.read_text(encoding="utf-8", errors="ignore"):
                    total_protegidos += 1
                    continue

                ramos = construir_ramos(cap, serie)
                layout = escolher_layout(cap["titulo"], len(ramos), ultimo_layout)
                ultimo_layout = layout
                dist_layouts[layout] += 1

                tem_jogo = bool(rev.get("tem_jogo"))
                rotulo_btn = "Ir para Jogo, Kahoot & Revisão →" if tem_jogo else "Ir para Revisão & Desafios →"
                desc_prox = (
                    "Agora coloque tudo em prática com o Jogo do Grupo, a Arena Kahoot!, o Estudo Guiado e a Jornada COC."
                    if tem_jogo
                    else "Agora teste o que revisou no mapa mental com a Arena Kahoot!, o Caderno de Estudo Guiado e a Jornada COC."
                )

                mod_ini = cap.get("modulos_inicio", "")
                mod_fim = cap.get("modulos_fim", "")
                faixa_mod = f"Módulos {mod_ini} a {mod_fim}" if (mod_ini and mod_fim and mod_ini != mod_fim) else (f"Módulo {mod_ini}" if mod_ini else "")
                tag_central = f"Cap. {cap_num} • {serie_label}" + (f" • {comp}" if comp == "Geometria" else "")
                sub_expr = faixa_mod or f"{len(cap.get('blocos') or [])} blocos de aula"

                # Escolhe fórmula representativa central (primeiro ramo que tenha expressão curta)
                desc_central = (
                    f"Visão integrada de {cap['titulo']} ({faixa_mod}). "
                    "Clique em qualquer bloco para abrir a regra completa, um exemplo e pontos de atenção."
                    if faixa_mod
                    else f"Visão integrada de {cap['titulo']}. Clique em cada conceito para revisar em detalhe."
                )

                mapa_id = f"{serie}-l{livro_num:02d}-{prefixo_geo}cap-{cap_num:02d}"
                for r in ramos:
                    ess_html, ess_txt = obter_essencia_html_e_texto(mapa_id, r["id"])
                    if ess_html:
                        r["resumoCurtoHtml"] = ess_html
                        r["resumoCurto"] = ess_txt
                svg_central = obter_diagrama_svg(mapa_id)

                payload = {
                    "id": mapa_id,
                    "serie": serie,
                    "tituloPagina": f"Mapa Mental — Capítulo {cap_num}: {cap['titulo']}",
                    "referenciaOficial": cap.get("referencia_oficial", f"Livro {livro_num} • Cap. {cap_num}"),
                    "layoutPadrao": layout,
                    "central": {
                        "tag": tag_central,
                        "tituloHtml": html_mod.escape(cap["titulo"]),
                        "expressaoHtml": html_mod.escape(sub_expr),
                        "descricaoHtml": desc_central,
                        "svgMini": svg_central,
                    },
                    "proximoPasso": {
                        "arquivo": rev_arq,
                        "titulo": f"Hora da Prática — Revisão & Desafios do Capítulo {cap_num}",
                        "descricao": desc_prox,
                        "rotuloBotao": rotulo_btn,
                    },
                    "ramos": ramos,
                }

                js_content = (
                    f"/* CMAT — Mapa Mental: {serie_label} • Livro {livro_num} • Cap. {cap_num} ({cap['titulo']}) */\n"
                    f"/* Gerado por scripts/gerar_mapas_mentais.py • Prof. Pedro Ivo Brasil */\n"
                    "window.CMAT_MAPA_DADOS = "
                    + json.dumps(payload, ensure_ascii=False, indent=2)
                    + ";\n"
                )
                js_file.write_text(js_content, encoding="utf-8")

                html_content = gerar_html_pagina(serie, serie_label, livro_num, cap, mapa_rel, js_rel)
                html_file.write_text(html_content, encoding="utf-8")
                total_gerados += 1

        # Grava JSON e espelho JS com paridade total
        json_txt = json.dumps(estrutura, ensure_ascii=False, indent=2) + "\n"
        json_path.write_text(json_txt, encoding="utf-8")
        js_path.write_text("window.CMAT_ESTRUTURA = " + json_txt.rstrip() + ";\n", encoding="utf-8")

    print(
        f"Mapas gerados: {total_gerados} | Protegidos (piloto): {total_protegidos} | "
        f"Layouts: radial={dist_layouts['radial']}, arvore={dist_layouts['arvore']}, fluxo={dist_layouts['fluxo']}"
    )


if __name__ == "__main__":
    main()
