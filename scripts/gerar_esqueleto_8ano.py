#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CMAT — Central de Matemática (8º Ano • 2027)
Gerador de Estrutura e Esqueletos HTML (Livros 1 a 9 • Capítulos 1 a 22 • Módulos 1 a 180)

Lê a aba "FERRAMENTA" de 8º ANO_MAT.xlsx usando apenas a biblioteca padrão do Python,
gera dados/estrutura-8ano.json + dados/estrutura-8ano.js e cria os arquivos HTML
dos blocos de módulos e páginas de Revisão & Desafios em 8ano/livro-1..9/.

REGRA DE SEGURANÇA:
Nunca sobrescreve um arquivo HTML que já contenha <!-- STATUS: PRONTO -->.
"""

import html
import json
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
PROJETO_DIR = SCRIPT_DIR.parent            # CMAT_2027/
WORKSPACE_DIR = PROJETO_DIR.parent         # raiz do workspace
XLSX_PATH = WORKSPACE_DIR / "8º ANO_MAT.xlsx"
ABA_ALVO = "FERRAMENTA"
MARCA_PRONTO = "<!-- STATUS: PRONTO -->"

# Mapeamento oficial COC 2027 (idêntico ao 9º Ano): 12 Grupos em 9 Livros
GRUPO_PARA_LIVRO = {
    1: (1, "Grupo 1"),
    2: (2, "Grupo 2"),
    3: (3, "Grupo 3"),
    4: (4, "Grupo 4"),
    5: (5, "Grupos 5 e 6"),
    6: (5, "Grupos 5 e 6"),
    7: (6, "Grupo 7"),
    8: (7, "Grupos 8 e 9"),
    9: (7, "Grupos 8 e 9"),
    10: (8, "Grupos 10 e 11"),
    11: (8, "Grupos 10 e 11"),
    12: (9, "Grupo 12"),
}


def ler_aba_xlsx(caminho_xlsx: Path, nome_aba: str):
    ns = {
        "main": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
        "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    }
    with zipfile.ZipFile(caminho_xlsx, "r") as z:
        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            root_ss = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root_ss.findall("main:si", ns):
                shared_strings.append("".join(t.text or "" for t in si.findall(".//main:t", ns)))

        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rel_map = {r.attrib["Id"]: r.attrib["Target"] for r in rels}

        sheet_path = None
        for s in wb.findall(".//main:sheet", ns):
            if s.attrib.get("name", "").strip() == nome_aba:
                rid = s.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
                target = rel_map[rid].lstrip("/")
                sheet_path = target if target.startswith("xl/") else f"xl/{target}"
                break
        if not sheet_path:
            raise ValueError(f"Aba '{nome_aba}' não encontrada em {caminho_xlsx}")

        ws = ET.fromstring(z.read(sheet_path))
        linhas = []
        for row in ws.findall(".//main:sheetData/main:row", ns):
            celulas = {}
            for c in row.findall("main:c", ns):
                ref = c.attrib.get("r", "")
                col = "".join(ch for ch in ref if ch.isalpha())
                tipo = c.attrib.get("t")
                v = c.find("main:v", ns)
                is_el = c.find("main:is", ns)
                if tipo == "s" and v is not None and v.text is not None:
                    val = shared_strings[int(v.text)]
                elif tipo == "inlineStr" and is_el is not None:
                    val = "".join(x.text or "" for x in is_el.findall(".//main:t", ns))
                elif v is not None and v.text is not None:
                    val = v.text
                else:
                    val = ""
                celulas[col] = val.strip()
            linhas.append(celulas)
        return linhas


def extrair_numero_e_texto(bruto: str):
    bruto = (bruto or "").strip()
    m = re.match(r"^(\d+)\s*[–\-—]\s*(.+)$", bruto)
    if m:
        return int(m.group(1)), m.group(2).strip()
    m2 = re.match(r"^(\d+)\s+(.+)$", bruto)
    if m2:
        return int(m2.group(1)), m2.group(2).strip()
    m3 = re.match(r"^(\d+)", bruto)
    if m3:
        return int(m3.group(1)), bruto
    return 0, bruto


def capitalizar_grupo(texto: str) -> str:
    t = texto.strip()
    if t.isupper():
        palavras = t.lower().split()
        minusc = {"de", "da", "do", "das", "dos", "e", "em", "na", "no", "a", "o", "as", "os", "à"}
        return " ".join(
            p if (i > 0 and p in minusc) else p.capitalize()
            for i, p in enumerate(palavras)
        )
    return t


def formatar_rotulo_modulos(modulos):
    if len(modulos) == 1:
        return f"Módulo {modulos[0]}"
    if len(modulos) == 2:
        return f"Módulos {modulos[0]} e {modulos[1]}"
    return f"Módulos {modulos[0]} a {modulos[-1]}"


def formatar_trilha_modulos(modulos):
    if len(modulos) == 1:
        return f"Módulo {modulos[0]}"
    return f"Módulos {modulos[0]}–{modulos[-1]}"


def nome_arquivo_bloco(modulos):
    if len(modulos) == 1:
        return f"mod-{modulos[0]:02d}.html"
    return f"mod-{modulos[0]:02d}-{modulos[-1]:02d}.html"


def arquivo_esta_pronto(caminho: Path) -> bool:
    if not caminho.exists():
        return False
    try:
        return MARCA_PRONTO in caminho.read_text(encoding="utf-8")[:600]
    except OSError:
        return False


def unir_lista_unica(itens):
    vistos = []
    for item in itens:
        texto = (item or "").strip()
        if texto and texto not in vistos:
            vistos.append(texto)
    return vistos


def unir_habilidades(lista_hab):
    codigos = []
    for h in lista_hab:
        for tok in re.split(r"[\s,;]+", (h or "").strip()):
            tok = tok.strip()
            if tok and tok not in codigos:
                codigos.append(tok)
    return codigos


def carregar_modulos_planilha():
    linhas = ler_aba_xlsx(XLSX_PATH, ABA_ALVO)
    cab = linhas[0]
    col_map = {re.sub(r"\s+", " ", nome.upper().strip()): col for col, nome in cab.items()}

    def pegar(linha, chave):
        col = col_map.get(chave)
        return linha.get(col, "").strip() if col else ""

    registros = []
    for linha in linhas[1:]:
        mod_raw = pegar(linha, "MÓDULO")
        try:
            mod_num = int(float(mod_raw))
        except (ValueError, TypeError):
            continue
        if not (1 <= mod_num <= 180):
            continue

        grupo_num, grupo_titulo = extrair_numero_e_texto(pegar(linha, "GRUPO"))
        cap_num, cap_titulo = extrair_numero_e_texto(pegar(linha, "CAPÍTULO"))
        livro_num, rotulo_grupos = GRUPO_PARA_LIVRO[grupo_num]

        registros.append({
            "grupo_numero": grupo_num,
            "grupo_titulo": capitalizar_grupo(grupo_titulo),
            "livro_numero": livro_num,
            "rotulo_grupos": rotulo_grupos,
            "capitulo_numero": cap_num,
            "capitulo_titulo": cap_titulo,
            "modulo": mod_num,
            "titulo": pegar(linha, "TÍTULO"),
            "assunto": pegar(linha, "ASSUNTO"),
            "habilidades": pegar(linha, "HABILIDADES"),
            "conteudo_digital": pegar(linha, "CONTEÚDO DIGITAL"),
        })

    registros.sort(key=lambda r: r["modulo"])
    return registros


def agrupar_em_estrutura(registros):
    livros_dict = {}
    for reg in registros:
        l_num = reg["livro_numero"]
        c_num = reg["capitulo_numero"]

        if l_num not in livros_dict:
            livros_dict[l_num] = {
                "numero": l_num,
                "pasta": f"8ano/livro-{l_num}",
                "grupo_numero": reg["grupo_numero"],
                "rotulo_grupos": reg["rotulo_grupos"],
                "grupos_titulos": [],
                "capitulos": {},
            }
        if reg["grupo_titulo"] not in livros_dict[l_num]["grupos_titulos"]:
            livros_dict[l_num]["grupos_titulos"].append(reg["grupo_titulo"])

        caps = livros_dict[l_num]["capitulos"]
        if c_num not in caps:
            caps[c_num] = {
                "numero": c_num,
                "titulo": reg["capitulo_titulo"],
                "grupo_numero": reg["grupo_numero"],
                "registros": [],
            }
        caps[c_num]["registros"].append(reg)

    livros_lista = []
    for l_num in sorted(livros_dict.keys()):
        livro_raw = livros_dict[l_num]
        capitulos_lista = []

        for c_num in sorted(livro_raw["capitulos"].keys()):
            cap_raw = livro_raw["capitulos"][c_num]
            regs = cap_raw["registros"]

            blocos_temp = []
            for r in regs:
                chave = r["titulo"]
                if blocos_temp and blocos_temp[-1]["_chave"] == chave:
                    blocos_temp[-1]["registros"].append(r)
                else:
                    blocos_temp.append({"_chave": chave, "titulo": r["titulo"], "registros": [r]})

            blocos_finais = []
            for idx, b in enumerate(blocos_temp):
                mods = [x["modulo"] for x in b["registros"]]
                arq_nome = nome_arquivo_bloco(mods)
                arq_rel = f"8ano/livro-{l_num}/{arq_nome}"
                arq_abs = PROJETO_DIR / arq_rel
                assuntos = unir_lista_unica([x["assunto"] for x in b["registros"]])
                subtitulo = assuntos[0] if assuntos else b["titulo"]
                if len(subtitulo) > 78:
                    subtitulo = subtitulo[:75].rstrip(" ;,.") + "..."

                blocos_finais.append({
                    "id": arq_nome.replace(".html", ""),
                    "arquivo": arq_rel,
                    "modulos": mods,
                    "rotulo_modulos": formatar_rotulo_modulos(mods),
                    "trilha_modulos": formatar_trilha_modulos(mods),
                    "referencia_oficial": f"Livro {l_num} • Grupo {cap_raw['grupo_numero']} • {formatar_rotulo_modulos(mods)}",
                    "aulas": f"{len(mods)} aula de 45 min" if len(mods) == 1 else f"{len(mods)} aulas de 45 min",
                    "titulo": b["titulo"],
                    "assuntos": assuntos,
                    "subtitulo_curto": subtitulo,
                    "habilidades": unir_habilidades([x["habilidades"] for x in b["registros"]]),
                    "conteudo_digital": " | ".join(unir_lista_unica([x["conteudo_digital"] for x in b["registros"]])),
                    "detalhes_modulos": [
                        {"modulo": x["modulo"], "titulo": x["titulo"], "assunto": x["assunto"]}
                        for x in b["registros"]
                    ],
                    "ultimo_do_capitulo": (idx == len(blocos_temp) - 1),
                    "status": "pronto" if arquivo_esta_pronto(arq_abs) else "esqueleto",
                })

            rev_rel = f"8ano/livro-{l_num}/revisao-cap-{c_num:02d}.html"
            rev_abs = PROJETO_DIR / rev_rel
            mod_ini = regs[0]["modulo"]
            mod_fim = regs[-1]["modulo"]
            odas = unir_lista_unica([x["conteudo_digital"] for x in regs if x["conteudo_digital"]])

            capitulos_lista.append({
                "numero": c_num,
                "titulo": cap_raw["titulo"],
                "modulos_inicio": mod_ini,
                "modulos_fim": mod_fim,
                "referencia_oficial": f"Livro {l_num} • Grupo {cap_raw['grupo_numero']} • Módulos {mod_ini} a {mod_fim}",
                "odas": odas,
                "blocos": blocos_finais,
                "revisao": {
                    "id": f"revisao-cap-{c_num:02d}",
                    "arquivo": rev_rel,
                    "titulo": f"Revisão & Desafios — Capítulo {c_num}",
                    "status": "pronto" if arquivo_esta_pronto(rev_abs) else "esqueleto",
                },
            })

        livros_lista.append({
            "numero": l_num,
            "pasta": livro_raw["pasta"],
            "grupo_numero": livro_raw["grupo_numero"],
            "rotulo_grupos": livro_raw["rotulo_grupos"],
            "grupo_titulo": " / ".join(livro_raw["grupos_titulos"]),
            "capitulos": capitulos_lista,
        })

    return {
        "projeto": "CMAT — Central de Matemática",
        "ano": "8º Ano",
        "organizacao": "Livros 1 a 9 • Capítulos 1 a 22 • Módulos 1 a 180",
        "autor": "Prof. Pedro Ivo Brasil",
        "livros": livros_lista,
    }


def render_html_modulo(livro, cap, bloco):
    esc = html.escape
    titulo = esc(bloco["titulo"])
    ref_oficial = esc(bloco["referencia_oficial"])
    trilha_mod = esc(bloco["trilha_modulos"])
    aulas = esc(bloco["aulas"])
    habs = " • ".join(bloco["habilidades"]) or "BNCC 8º Ano"
    itens_assunto = "".join(f"<li>{esc(a)}</li>" for a in bloco["assuntos"]) or f"<li>{titulo}</li>"
    pag_rel = bloco["arquivo"]

    return f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{titulo} ({trilha_mod}) — CMAT 8º Ano</title>
  <link rel="stylesheet" href="../../assets/css/cmat.css" />
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
  <link rel="icon" type="image/png" href="../../favicon.png" />
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png" />
</head>
<body data-base="../../" data-serie="8ano" data-pagina="{esc(pag_rel)}">

  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="brand-group">
        <a href="../index.html" class="brand-link" title="Início — CMAT 8º Ano">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.4" r="1.85" fill="currentColor" stroke="none"></circle><path d="M9.8 8.9L4.2 18.8M14.2 8.9L19.8 18.8" stroke-width="2.35"></path><path d="M7.3 14.3a7.9 7.9 0 0 0 9.4 0" stroke-width="1.85"></path></svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>
        <span class="trilha-sep" aria-hidden="true">|</span>
        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">
          <span>8º Ano</span><span>›</span><span>Livro {livro['numero']}</span><span>›</span><strong>{trilha_mod}</strong>
        </nav>
      </div>
    </div>
    <button id="btn-projetor" class="btn-projetor" type="button" title="Modo Projetor">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>
      <span id="lbl-projetor">Modo Projetor</span>
    </button>
  </header>

  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — 8º Ano">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">CMAT • 8º Ano</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">Livros 1 a 9 • Capítulos 1 a 22</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>
    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • 8º Ano</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>

  <main>
    <div class="container">
      <section class="cabecalho-modulo">
        <div class="badges">
          <span class="badge badge-blue">{ref_oficial}</span>
          <span class="badge badge-green">Capítulo {cap['numero']} — {esc(cap['titulo'])}</span>
          <span class="badge badge-muted">{aulas}</span>
        </div>
        <h1 class="tela-titulo">{titulo}</h1>
        <p class="text-sec" style="margin-top:0.35rem;">Habilidades BNCC: {esc(habs)}</p>
      </section>

      <div class="tabs-nav" role="tablist">
        <button class="tab-btn active" type="button" data-tab="teoria" role="tab" aria-selected="true">Síntese Teórica</button>
        <button class="tab-btn" type="button" data-tab="pratica" role="tab" aria-selected="false">Em Sala &amp; Tarefa</button>
      </div>

      <section class="tab-panel active" data-panel="teoria" role="tabpanel">
        <div class="card">
          <span class="kicker">Estrutura Curricular Oficial • 8º Ano (2027)</span>
          <h2 class="card-title">Objetos de estudo deste bloco</h2>
          <ul class="lista-limpa" style="margin-top:0.65rem;">
            {itens_assunto}
          </ul>
          <p class="text-sec" style="margin-top:0.9rem;">
            Página estrutural preparada para desenvolvimento da Síntese Teórica, exemplos resolvidos e laboratório interativo do {ref_oficial}.
          </p>
        </div>
      </section>

      <section class="tab-panel" data-panel="pratica" role="tabpanel">
        <div class="card">
          <span class="kicker">Rotina de Estudo • {ref_oficial}</span>
          <h2 class="card-title">Exercícios Propostos e Registro no Google Sala de Aula</h2>
          <p class="text-sec" style="margin-top:0.5rem;">
            Resolva os <strong>Exercícios Propostos</strong> no livro físico ({ref_oficial}) e registre suas respostas no <strong>Formulário Google</strong> vinculado ao <strong>Google Sala de Aula</strong>. A nota e o gabarito ficam ocultos até a correção coletiva em sala na aula seguinte.
          </p>
        </div>
      </section>
    </div>
  </main>

  <div id="aviso-flutuante" class="aviso-flutuante" role="status" aria-live="polite"></div>

  <footer>
    CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>
  </footer>

  <script src="../../dados/estrutura-8ano.js"></script>
  <script src="../../assets/js/cmat-core.js"></script>
</body>
</html>
"""


def render_html_revisao(livro, cap):
    esc = html.escape
    pag_rel = cap["revisao"]["arquivo"]
    ref_oficial = esc(cap["referencia_oficial"])
    return f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Revisão &amp; Desafios — Capítulo {cap['numero']} • CMAT 8º Ano</title>
  <link rel="stylesheet" href="../../assets/css/cmat.css" />
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
  <link rel="icon" type="image/png" href="../../favicon.png" />
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png" />
</head>
<body class="tema-arena" data-base="../../" data-serie="8ano" data-pagina="{esc(pag_rel)}">

  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="brand-group">
        <a href="../index.html" class="brand-link" title="Início — CMAT 8º Ano">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.4" r="1.85" fill="currentColor" stroke="none"></circle><path d="M9.8 8.9L4.2 18.8M14.2 8.9L19.8 18.8" stroke-width="2.35"></path><path d="M7.3 14.3a7.9 7.9 0 0 0 9.4 0" stroke-width="1.85"></path></svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>
        <span class="trilha-sep" aria-hidden="true">|</span>
        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">
          <span>8º Ano</span><span>›</span><span>Livro {livro['numero']}</span><span>›</span><strong>Revisão • Cap. {cap['numero']}</strong>
        </nav>
      </div>
    </div>
  </header>

  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — 8º Ano">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">CMAT • 8º Ano</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">Livros 1 a 9 • Capítulos 1 a 22</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>
    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • 8º Ano</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>

  <main>
    <div class="container">
      <section class="cabecalho-modulo">
        <div class="badges">
          <span class="badge badge-blue">{ref_oficial}</span>
        </div>
        <h1 class="tela-titulo">Revisão &amp; Desafios — Capítulo {cap['numero']}</h1>
        <p class="text-sec" style="margin-top:0.35rem;">{esc(cap['titulo'])}</p>
      </section>

      <section class="card">
        <span class="kicker">Arena Kahoot! • Padrão CMAT (45 questões)</span>
        <h2 class="card-title">Fases progressivas do Capítulo {cap['numero']}</h2>
        <p class="text-sec" style="margin-top:0.5rem;">
          Estrutura pronta para receber a Fase 1 (Em Sala • 10 questões), Fase 2 (Assíncrona • 15 questões), Fase 3 (Aprofundamento • 20 questões) e o Caderno de Revisão — Capítulo {cap['numero']} (Estudo Guiado).
        </p>
      </section>
    </div>
  </main>

  <footer>
    CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>
  </footer>

  <script src="../../dados/estrutura-8ano.js"></script>
  <script src="../../assets/js/cmat-core.js"></script>
</body>
</html>
"""


def main():
    registros = carregar_modulos_planilha()
    estrutura = agrupar_em_estrutura(registros)

    dados_dir = PROJETO_DIR / "dados"
    dados_dir.mkdir(parents=True, exist_ok=True)
    json_path = dados_dir / "estrutura-8ano.json"
    js_path = dados_dir / "estrutura-8ano.js"

    json_txt = json.dumps(estrutura, ensure_ascii=False, indent=2)
    json_path.write_text(json_txt + "\n", encoding="utf-8")
    js_path.write_text(f"window.CMAT_ESTRUTURA = {json_txt};\n", encoding="utf-8")

    criados = 0
    preservados = 0
    for livro in estrutura["livros"]:
        pasta_livro = PROJETO_DIR / livro["pasta"]
        pasta_livro.mkdir(parents=True, exist_ok=True)
        for cap in livro["capitulos"]:
            for bloco in cap["blocos"]:
                arq = PROJETO_DIR / bloco["arquivo"]
                if arquivo_esta_pronto(arq):
                    preservados += 1
                else:
                    arq.write_text(render_html_modulo(livro, cap, bloco), encoding="utf-8")
                    criados += 1
            rev_arq = PROJETO_DIR / cap["revisao"]["arquivo"]
            if arquivo_esta_pronto(rev_arq):
                preservados += 1
            else:
                rev_arq.write_text(render_html_revisao(livro, cap), encoding="utf-8")
                criados += 1

    print(f"Estrutura 8º Ano gerada: {len(estrutura['livros'])} livros, "
          f"{sum(len(l['capitulos']) for l in estrutura['livros'])} capítulos, "
          f"{sum(len(c['blocos']) for l in estrutura['livros'] for c in l['capitulos'])} blocos de módulos.")
    print(f"HTMLs criados/atualizados: {criados} | Preservados (STATUS: PRONTO): {preservados}")


if __name__ == "__main__":
    main()
