#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CMAT — Central de Matemática (9º Ano)
Gerador de Esqueleto por Livros e Capítulos (Livros 1, 2 e 3 • Capítulos 1 a 6 • Módulos 1 a 54)

Lê a aba "FERRAMENTA" de base/9º ANO_MAT.xlsx usando apenas a biblioteca
padrão do Python (sem dependências externas), gera dados/estrutura-9ano.json
(e o espelho offline dados/estrutura-9ano.js) e cria os arquivos HTML dos
blocos de módulos e das páginas de Revisão & Desafios (Capítulos 1 a 6).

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
XLSX_PATH = WORKSPACE_DIR / "base" / "9º ANO_MAT.xlsx"
ABA_ALVO = "FERRAMENTA"
MARCA_PRONTO = "<!-- STATUS: PRONTO -->"

MODULO_MIN = 1
MODULO_MAX = 54


def ler_aba_xlsx(caminho_xlsx: Path, nome_aba: str):
    """Lê uma aba de arquivo .xlsx usando apenas zipfile + ElementTree."""
    ns = {
        "main": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
        "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    }
    with zipfile.ZipFile(caminho_xlsx, "r") as z:
        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            root_ss = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root_ss.findall("main:si", ns):
                partes = [t.text or "" for t in si.findall(".//main:t", ns)]
                shared_strings.append("".join(partes))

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
    """Separa rótulos do tipo '1 – Razão e proporção' em (1, 'Razão e proporção')."""
    bruto = (bruto or "").strip()
    m = re.match(r"^(\d+)\s*[–\-—]\s*(.+)$", bruto)
    if m:
        return int(m.group(1)), m.group(2).strip()
    m2 = re.match(r"^(\d+)", bruto)
    if m2:
        return int(m2.group(1)), bruto
    return 0, bruto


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
    """Verifica se o arquivo HTML já contém a marcação de proteção."""
    if not caminho.exists():
        return False
    try:
        inicio = caminho.read_text(encoding="utf-8")[:600]
        return MARCA_PRONTO in inicio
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
    if not linhas:
        raise ValueError("Planilha vazia.")

    cab = linhas[0]
    col_map = {}
    for col, nome in cab.items():
        chave = re.sub(r"\s+", " ", nome.upper().strip())
        col_map[chave] = col

    def pegar(linha, chave):
        col = col_map.get(chave)
        return linha.get(col, "").strip() if col else ""

    registros = []
    for linha in linhas[1:]:
        mod_str = pegar(linha, "MÓDULO")
        if not mod_str.isdigit():
            continue
        mod_num = int(mod_str)
        if not (MODULO_MIN <= mod_num <= MODULO_MAX):
            continue

        grupo_num, grupo_titulo = extrair_numero_e_texto(pegar(linha, "GRUPO"))
        cap_num, cap_titulo = extrair_numero_e_texto(pegar(linha, "CAPÍTULO"))

        registros.append({
            "grupo_numero": grupo_num,
            "grupo_titulo": grupo_titulo,
            "livro_numero": grupo_num,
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
    """Agrupa módulos consecutivos de mesmo TÍTULO (e regra especial 11–18)."""
    livros_dict = {}

    for reg in registros:
        l_num = reg["livro_numero"]
        c_num = reg["capitulo_numero"]

        if l_num not in livros_dict:
            livros_dict[l_num] = {
                "numero": l_num,
                "pasta": f"9ano/livro-{l_num}",
                "grupo_numero": reg["grupo_numero"],
                "grupo_titulo": reg["grupo_titulo"],
                "capitulos": {},
            }

        caps = livros_dict[l_num]["capitulos"]
        if c_num not in caps:
            caps[c_num] = {
                "numero": c_num,
                "titulo": reg["capitulo_titulo"],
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
                # Regra especial: Módulos 11 a 18 reunidos em "Variações e Gráficos"
                if 11 <= r["modulo"] <= 18:
                    chave_agrupamento = "__VAR_11_18__"
                    titulo_bloco = "Variações e Gráficos"
                else:
                    chave_agrupamento = r["titulo"]
                    titulo_bloco = r["titulo"]

                if blocos_temp and blocos_temp[-1]["_chave"] == chave_agrupamento:
                    blocos_temp[-1]["registros"].append(r)
                else:
                    blocos_temp.append({
                        "_chave": chave_agrupamento,
                        "titulo": titulo_bloco,
                        "registros": [r],
                    })

            blocos_finais = []
            for idx, b in enumerate(blocos_temp):
                mods = [x["modulo"] for x in b["registros"]]
                arq_nome = nome_arquivo_bloco(mods)
                arq_rel = f"9ano/livro-{l_num}/{arq_nome}"
                arq_abs = PROJETO_DIR / arq_rel

                assuntos = unir_lista_unica([x["assunto"] for x in b["registros"]])
                habilidades = unir_habilidades([x["habilidades"] for x in b["registros"]])
                conteudos_dig = unir_lista_unica([x["conteudo_digital"] for x in b["registros"]])
                subtitulos_mods = [
                    {"modulo": x["modulo"], "titulo": x["titulo"], "assunto": x["assunto"]}
                    for x in b["registros"]
                ]

                rotulo_mods = formatar_rotulo_modulos(mods)
                trilha_mods = formatar_trilha_modulos(mods)
                ref_oficial = f"Livro {l_num} • Grupo {livro_raw['grupo_numero']} • {rotulo_mods}"
                qtd_aulas = len(mods)
                rotulo_aulas = "1 aula de 45 min" if qtd_aulas == 1 else f"{qtd_aulas} aulas de 45 min"

                subtitulo_curto = "; ".join(assuntos[:2])
                if len(subtitulo_curto) > 78:
                    subtitulo_curto = subtitulo_curto[:75].rstrip(" ;,.") + "..."

                blocos_finais.append({
                    "id": arq_nome.replace(".html", ""),
                    "arquivo": arq_rel,
                    "modulos": mods,
                    "rotulo_modulos": rotulo_mods,
                    "trilha_modulos": trilha_mods,
                    "referencia_oficial": ref_oficial,
                    "aulas": rotulo_aulas,
                    "titulo": b["titulo"],
                    "assuntos": assuntos,
                    "subtitulo_curto": subtitulo_curto,
                    "habilidades": habilidades,
                    "conteudo_digital": " • ".join(conteudos_dig),
                    "detalhes_modulos": subtitulos_mods,
                    "ultimo_do_capitulo": (idx == len(blocos_temp) - 1),
                    "status": "pronto" if arquivo_esta_pronto(arq_abs) else "esqueleto",
                })

            rev_rel = f"9ano/livro-{l_num}/revisao-cap-{c_num:02d}.html"
            rev_abs = PROJETO_DIR / rev_rel
            mods_cap = [r["modulo"] for r in regs]
            odas_cap = unir_lista_unica([r["conteudo_digital"] for r in regs])

            capitulos_lista.append({
                "numero": c_num,
                "titulo": cap_raw["titulo"],
                "modulos_inicio": mods_cap[0],
                "modulos_fim": mods_cap[-1],
                "referencia_oficial": f"Livro {l_num} • Grupo {livro_raw['grupo_numero']} • Módulos {mods_cap[0]} a {mods_cap[-1]}",
                "odas": odas_cap,
                "blocos": blocos_finais,
                "revisao": {
                    "id": f"revisao-cap-{c_num:02d}",
                    "arquivo": rev_rel,
                    "titulo": f"Revisão & Desafios • Capítulo {c_num}",
                    "status": "pronto" if arquivo_esta_pronto(rev_abs) else "esqueleto",
                },
            })

        livros_lista.append({
            "numero": l_num,
            "pasta": livro_raw["pasta"],
            "grupo_numero": livro_raw["grupo_numero"],
            "grupo_titulo": livro_raw["grupo_titulo"],
            "capitulos": capitulos_lista,
        })

    return {
        "projeto": "CMAT — Central de Matemática",
        "ano": "9º Ano",
        "organizacao": "Livros 1 a 3 • Capítulos 1 a 6 • Módulos 1 a 54",
        "autor": "Prof. Pedro Ivo Brasil",
        "livros": livros_lista,
    }


def html_chrome_topo(base: str, trilha_html: str, gaveta_titulo: str, gaveta_sub: str) -> str:
    return f"""  <!-- ==================== BARRA SUPERIOR FIXA ==================== -->
  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação" title="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>

      <div class="brand-group">
        <a href="{base}index.html" class="brand-link" title="Início — CMAT Central de Matemática">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19L12 5l8 14H4z"></path>
              <circle cx="12" cy="14" r="2" fill="currentColor"></circle>
            </svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>

        <span class="trilha-sep" aria-hidden="true">|</span>

        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">{trilha_html}</nav>
      </div>
    </div>

    <button id="btn-projetor" class="btn-projetor" type="button" title="Amplia a tipografia e ativa tela cheia para projeção em sala">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        <rect x="2" y="3" width="20" height="14" rx="2"></rect>
        <path d="M8 21h8M12 17v4"></path>
      </svg>
      <span id="lbl-projetor">Modo Projetor</span>
    </button>
  </header>

  <!-- ==================== GAVETA LATERAL RETRÁTIL (☰ ÍNDICE) ==================== -->
  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — 9º Ano">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">{html.escape(gaveta_titulo)}</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">{html.escape(gaveta_sub)}</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>

    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • 9º Ano</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>"""


def html_chrome_base(incluir_modal_senha: bool = False, url_k1: str = "#") -> str:
    modal_senha = ""
    if incluir_modal_senha:
        k1_esc = html.escape(url_k1, quote=True)
        modal_senha = f"""  <!-- ==================== MODAL ESCURO: ACESSO RESTRITO AO PROFESSOR ==================== -->
  <div id="modal-senha-fundo" class="modal-fundo">
    <div id="modal-senha-caixa" class="modal-caixa escuro" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-senha">
      <span class="fase-tag ouro">Acesso Restrito ao Professor</span>
      <h3 id="titulo-modal-senha" class="card-title" style="font-size: 1.15rem; margin-top: 0.25rem;">Fase 1 — Em Sala (10 questões)</h3>
      <p class="text-sec" style="font-size: 0.88rem; margin-bottom: 0.95rem;">
        Espaço reservado ao professor para iniciar o jogo na projeção. Os alunos entram na atividade em sala utilizando o <strong>PIN</strong> projetado.
      </p>

      <form id="form-senha-kahoot">
        <label for="campo-senha-kahoot" style="font-size: 0.82rem; font-weight: 700; color: #e2e8f0;">Senha do professor:</label>
        <input id="campo-senha-kahoot" type="password" class="input-senha" placeholder="Digite a senha reservada..." autocomplete="off" />

        <div id="erro-senha" class="msg-erro">
          Senha incorreta. Este acesso é exclusivo do professor para iniciar o jogo em sala.
        </div>

        <div id="sucesso-senha" class="msg-sucesso">
          <strong>Acesso liberado!</strong> Redirecionando para o Kahoot! em nova aba.<br />
          <span style="font-size: 0.78rem; color: #a7f3d0;">Se o navegador bloquear a abertura automática, utilize o botão abaixo:</span><br />
          <a id="link-contingencia-kahoot" data-url="{k1_esc}" href="{k1_esc}" target="_blank" rel="noopener noreferrer" class="btn-arena esmeralda" style="margin-top: 0.65rem;">
            Abrir Jogo no Kahoot! ↗
          </a>
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.55rem; margin-top: 1.15rem;">
          <button id="btn-cancelar-senha" type="button" class="btn btn-outline" style="background:#1e293b; color:#f8fafc; border-color:#334155;">Cancelar</button>
          <button type="submit" class="btn-arena ouro" style="width:auto; padding:0.65rem 1.15rem;">Validar e Abrir Jogo</button>
        </div>
      </form>

      <div class="dica-proto">
        Ambiente de validação: utilize a senha <strong style="color:#f8fafc;">cmat</strong> para testar o desbloqueio.
      </div>
    </div>
  </div>

"""

    return f"""{modal_senha}  <!-- ==================== MODAL INFORMATIVO ==================== -->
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

  <!-- ==================== AVISO FLUTUANTE ==================== -->
  <div id="aviso-flutuante" class="aviso-flutuante" role="status" aria-live="polite"></div>

  <!-- ==================== RODAPÉ FIXO ==================== -->
  <footer>
    CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>
  </footer>"""


def gerar_html_bloco(livro, cap, bloco) -> str:
    base = "../../"
    atividade_cod = f'9ef-l{livro["numero"]:02d}-{Path(bloco["arquivo"]).stem}'
    trilha = (
        f'<span>9º Ano</span><span>›</span>'
        f'<span>Livro {livro["numero"]}</span><span>›</span>'
        f'<strong>{html.escape(bloco["trilha_modulos"])}</strong>'
    )
    assunto_texto = " • ".join(bloco["assuntos"]) if bloco["assuntos"] else bloco["titulo"]
    habs_html = "".join(
        f'<span class="tag-habilidade">{html.escape(h)}</span>'
        for h in bloco["habilidades"]
    ) or '<span class="text-sec">Definidas no planejamento anual do 9º Ano.</span>'

    oda_html = ""
    if bloco["conteudo_digital"]:
        oda_html = (
            f'<div class="exemplo-box" style="margin-top:0.85rem;">'
            f'<strong>Conteúdo Digital (Jornada COC):</strong> {html.escape(bloco["conteudo_digital"])}'
            f'</div>'
        )

    bloco_continuidade = ""
    if bloco["ultimo_do_capitulo"]:
        rev_href = f'revisao-cap-{cap["numero"]:02d}.html'
        bloco_continuidade = f"""
          <div class="card" style="background:#0f172a; border-color:#334155; color:#f8fafc; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem;">
            <div>
              <span class="fase-tag ouro">Fechamento do Capítulo {cap["numero"]}</span>
              <h3 style="font-size:1.1rem; font-weight:800; color:#f8fafc; margin:0.2rem 0;">Pronto para a Revisão &amp; Desafios do Capítulo {cap["numero"]}?</h3>
              <p style="font-size:0.86rem; color:#cbd5e1;">Acesse os 3 blocos da Arena Kahoot! (45 questões), o Estudo Guiado e o direcionamento para o Jornada COC.</p>
            </div>
            <a href="{rev_href}" class="btn-arena ciano" style="width:auto; padding:0.74rem 1.2rem;">Avançar para ★ Revisão &amp; Desafios • Capítulo {cap["numero"]} →</a>
          </div>"""

    return f"""<!-- STATUS: ESQUELETO -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CMAT — {html.escape(bloco["titulo"])} ({html.escape(bloco["referencia_oficial"])})</title>
  <link rel="icon" type="image/svg+xml" href="{base}favicon.svg" />
  <link rel="icon" type="image/png" href="{base}favicon.png" />
  <link rel="apple-touch-icon" href="{base}apple-touch-icon.png" />
  <link rel="stylesheet" href="{base}assets/css/cmat.css" />
</head>
<body data-base="{base}" data-pagina="{html.escape(bloco["arquivo"])}" data-aba-inicial="sintese">

{html_chrome_topo(base, trilha, f'Livro {livro["numero"]} • Grupo {livro["grupo_numero"]}', f'Cap. {cap["numero"]} — {cap["titulo"]}')}

  <!-- ==================== ÁREA PRINCIPAL ==================== -->
  <main>
    <div class="container">
      <section class="tela-header">
        <div class="badges">
          <span class="badge badge-blue">{html.escape(bloco["referencia_oficial"])}</span>
          <span class="badge badge-green">{html.escape(bloco["aulas"])}</span>
        </div>
        <h1 class="tela-titulo">{html.escape(bloco["titulo"])}</h1>
        <p class="text-sec" style="margin-top:0.35rem; max-width:860px;">{html.escape(assunto_texto)}</p>
        <div class="tabs-bar" role="tablist">
          <button class="tab-btn ativo" data-tab="sintese" type="button" role="tab" aria-selected="true">1. Síntese Teórica</button>
          <button class="tab-btn" data-tab="lab" type="button" role="tab" aria-selected="false">2. Laboratório Interativo</button>
          <button class="tab-btn" data-tab="tarefa" type="button" role="tab" aria-selected="false">3. Em Sala &amp; Tarefa</button>
        </div>
      </section>

      <!-- ABA 1: SÍNTESE TEÓRICA -->
      <section class="tab-panel ativo" data-panel="sintese">
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="card">
            <span class="kicker">Planejamento Oficial • Capítulo {cap["numero"]} — {html.escape(cap["titulo"])}</span>
            <h2 class="card-title">Escopo da Aula ({html.escape(bloco["referencia_oficial"])})</h2>
            <p class="text-sec" style="margin-bottom:0.75rem;">
              <strong>Assuntos previstos:</strong> {html.escape(assunto_texto)}
            </p>
            <div style="margin-top:0.5rem;">
              <div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.35rem;">Habilidades BNCC</div>
              <div>{habs_html}</div>
            </div>
            {oda_html}
          </div>

          <div class="card">
            <span class="kicker">Em Preparação</span>
            <h2 class="card-title">Síntese Teórica e Exercício Guiado</h2>
            <div class="placeholder-box">
              Conteúdo autoral desta aula em elaboração para o <strong>{html.escape(bloco["referencia_oficial"])}</strong>. Quando finalizado, esta página receberá a síntese teórica completa, fórmulas com tipografia matemática e exercício guiado passo a passo.
            </div>
          </div>
        </div>
      </section>

      <!-- ABA 2: LABORATÓRIO INTERATIVO -->
      <section class="tab-panel" data-panel="lab">
        <div class="card">
          <span class="kicker">Laboratório Interativo • {html.escape(bloco["referencia_oficial"])}</span>
          <h2 class="card-title">Simulação Interativa em Preparação</h2>
          <div class="placeholder-box">
            O laboratório interativo deste bloco está em desenvolvimento. Todas as simulações da CMAT funcionam 100% offline, com rigor matemático, malha quadriculada, marcações numéricas nos eixos e assinatura discreta <strong>Prof. Pedro Ivo Brasil</strong>.
          </div>
        </div>
      </section>

      <!-- ABA 3: EM SALA & TAREFA -->
      <section class="tab-panel" data-panel="tarefa">
        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="grid-2">
            <div class="card">
              <span class="kicker">Em Sala de Aula</span>
              <h2 class="card-title">Exercícios de Aplicação</h2>
              <p class="text-sec" style="margin-bottom:0.85rem;">Resolva diretamente no livro físico acompanhando a projeção na CMAT durante a prática guiada em sala:</p>
              <div class="formula-box" style="margin:0;"><strong style="font-size:0.94rem;">{html.escape(bloco["referencia_oficial"])} — Exercícios de Aplicação</strong></div>
            </div>

            <div class="card" style="border-color:var(--green-border); display:flex; flex-direction:column; justify-content:space-between; gap:1rem;">
              <div>
                <span class="kicker" style="color:var(--green);">Tarefa de Casa (Google Sala de Aula)</span>
                <h2 class="card-title">Exercícios Propostos</h2>
                <p class="text-sec" style="margin-bottom:0.75rem;">Resolva à mão no livro físico e registre suas respostas finais no Formulário Google vinculado à atividade no Google Sala de Aula:</p>
                <div class="formula-box" style="margin:0 0 0.85rem; border-left-color:var(--green);"><strong style="font-size:0.94rem;">{html.escape(bloco["referencia_oficial"])} — Exercícios Propostos</strong></div>
                <div style="background:var(--green-soft); border:1px solid var(--green-border); border-radius:var(--radius-sm); padding:0.78rem 0.95rem; font-size:0.84rem; color:#14532d;">
                  <strong>Atenção:</strong> O sistema registra seu envio automaticamente sem exibir nota ou gabarito antecipadamente. A correção coletiva e a devolutiva acontecem juntas na aula seguinte.
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
                <button id="btn-registrar-tarefa" type="button" class="btn btn-green">Registrar Tarefa de Casa (Google Sala de Aula)</button>
                <button id="btn-resultados-tarefa" type="button" class="btn btn-resultados-prof" data-atividade="{atividade_cod}">🔒 RESULTADOS DA TURMA</button>
              </div>
            </div>
          </div>{bloco_continuidade}
        </div>
      </section>
    </div>
  </main>

{html_chrome_base(incluir_modal_senha=False)}

  <script src="{base}dados/estrutura-9ano.js"></script>
  <script src="{base}assets/js/cmat-core.js"></script>
  <script src="{base}dados/resultados-endpoints.js"></script>
  <script src="{base}assets/js/cmat-resultados.js"></script>
</body>
</html>
"""


def gerar_html_revisao(livro, cap) -> str:
    base = "../../"
    trilha = (
        f'<span>9º Ano</span><span>›</span>'
        f'<span>Livro {livro["numero"]}</span><span>›</span>'
        f'<strong>★ Revisão &amp; Desafios • Cap. {cap["numero"]}</strong>'
    )
    oda_texto = (
        f' e explorar o conteúdo digital <strong>{html.escape(" • ".join(cap["odas"]))}</strong>'
        if cap["odas"] else ""
    )

    roteiros = [
        f'Resuma os conceitos centrais estudados no Capítulo {cap["numero"]} ({cap["titulo"]}) com exemplos resolvidos passo a passo.',
        f'Quais são os erros mais comuns nos exercícios do Capítulo {cap["numero"]} ({cap["titulo"]}) e como evitá-los na prova?',
        f'Elabore 3 problemas inéditos envolvendo os tópicos de {cap["referencia_oficial"]} para revisão antes da avaliação.',
    ]

    html_roteiros = "\n".join(
        f'              <div class="roteiro-item">\n'
        f'                <span>“{html.escape(r)}”</span>\n'
        f'                <button type="button" class="btn-copiar-roteiro" data-texto="{html.escape(r, quote=True)}">Copiar</button>\n'
        f'              </div>'
        for r in roteiros
    )

    caderno_url = "#"
    csv_cad = Path(__file__).resolve().parent.parent / "dados" / "CMAT — Planilha-Mestre de Links - 9º Ano — Cadernos.csv"
    if csv_cad.is_file():
        import csv as _csv
        with open(csv_cad, encoding="utf-8") as _f:
            for _row in _csv.reader(_f):
                if _row and _row[0].strip() == f'L{int(livro["numero"]):02d}-CAD' and len(_row) > 3:
                    caderno_url = _row[3].strip()
                    break

    k1_url = "#"
    k2_url = "https://kahoot.it/"
    k3_url = "https://kahoot.it/"
    csv_kahoot = Path(__file__).resolve().parent.parent / "dados" / "CMAT — Planilha-Mestre de Links - 9º Ano — Kahoot!.csv"
    if csv_kahoot.is_file():
        import csv as _csv_k
        prefixo_k = f'L{int(livro["numero"]):02d}-C{int(cap["numero"]):02d}-'
        with open(csv_kahoot, encoding="utf-8") as _fk:
            for _row in _csv_k.reader(_fk):
                if _row and len(_row) > 3:
                    cod = _row[0].strip()
                    if cod == prefixo_k + "K1":
                        k1_url = _row[3].strip()
                    elif cod == prefixo_k + "K2":
                        k2_url = _row[3].strip()
                    elif cod == prefixo_k + "K3":
                        k3_url = _row[3].strip()

    return f"""<!-- STATUS: ESQUELETO -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CMAT — Revisão &amp; Desafios • Capítulo {cap["numero"]} ({html.escape(cap["titulo"])})</title>
  <link rel="icon" type="image/svg+xml" href="{base}favicon.svg" />
  <link rel="icon" type="image/png" href="{base}favicon.png" />
  <link rel="apple-touch-icon" href="{base}apple-touch-icon.png" />
  <link rel="stylesheet" href="{base}assets/css/cmat.css" />
</head>
<body data-base="{base}" data-pagina="{html.escape(cap["revisao"]["arquivo"])}">

{html_chrome_topo(base, trilha, f'Livro {livro["numero"]} • Grupo {livro["grupo_numero"]}', f'Cap. {cap["numero"]} — {cap["titulo"]}')}

  <!-- ==================== ÁREA PRINCIPAL ==================== -->
  <main>
    <div class="container">
      <div class="arena-shell">
        <div class="arena-header-limpo">
          <h1 class="arena-titulo">Revisão &amp; Desafios • Capítulo {cap["numero"]}</h1>
        </div>

        <section>
          <div class="arena-secao-titulo">
            <h2>Arena Kahoot!</h2>
          </div>

          <div class="grid-3">
            <div class="fase-card ouro">
              <div>
                <span class="fase-tag ouro">Fase 1 • Em Sala</span>
                <h3 class="fase-titulo">Em Sala (10 questões)</h3>
                <p class="fase-desc">Fechamento do capítulo. Acesso exclusivo do professor para iniciar na projeção.</p>
              </div>
              <button id="btn-kahoot-sala" type="button" class="btn-arena ouro">Iniciar Jogo em Sala (Acesso do Professor)</button>
            </div>

            <div class="fase-card ciano">
              <div>
                <span class="fase-tag ciano">Fase 2 • Assíncrona</span>
                <h3 class="fase-titulo">Assíncrona (15 questões)</h3>
                <p class="fase-desc">Revisão intermediária disponível desde o início para praticar em casa, no celular ou no computador, consolidando os conceitos do Capítulo {cap["numero"]}.</p>
              </div>
              <a href="{html.escape(k2_url, quote=True)}" target="_blank" rel="noopener noreferrer" class="btn-arena ciano">Abrir Desafio de 15 Questões</a>
            </div>

            <div class="fase-card esmeralda">
              <div>
                <span class="fase-tag esmeralda">Fase 3 • Aprofundamento</span>
                <h3 class="fase-titulo">Aprofundamento (20 questões)</h3>
                <p class="fase-desc">Revisão completa disponível desde o início, voltada para as provas internas e para as Avaliações Nacionais.</p>
              </div>
              <a href="{html.escape(k3_url, quote=True)}" target="_blank" rel="noopener noreferrer" class="btn-arena esmeralda">Abrir Desafio de 20 Questões</a>
            </div>
          </div>
        </section>

        <section>
          <div class="arena-secao-titulo">
            <h2>Base de Apoio</h2>
            <span class="arena-selo" style="color:#a7f3d0; border-color:rgba(52,211,153,0.45); background:rgba(16,185,129,0.12);">Estudo Guiado &amp; Jornada COC</span>
          </div>

          <div class="grid-2">
            <div class="base-card">
              <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.65rem;">
                <div>
                  <span class="fase-tag ciano">Estudo Guiado</span>
                  <h3 class="fase-titulo">Caderno de Revisão — Capítulo {cap["numero"]}</h3>
                </div>
                <a href="{caderno_url}" target="_blank" rel="noopener noreferrer" class="btn-arena ciano" style="width:auto; padding:0.55rem 0.95rem;">Abrir Caderno de Estudo Guiado ↗</a>
              </div>
              <p class="fase-desc" style="margin-top:0;">Utilize os roteiros de revisão e as perguntas-chave abaixo para estudar de forma organizada antes das provas:</p>
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
{html_roteiros}
              </div>
            </div>

            <div class="base-card">
              <div>
                <span class="fase-tag esmeralda">Jornada COC</span>
                <h3 class="fase-titulo">Para Conferir — Capítulo {cap["numero"]}</h3>
                <p class="fase-desc" style="margin-top:0.5rem;">Ao finalizar o <strong>{html.escape(cap["referencia_oficial"])}</strong>, acesse o <strong>Jornada COC</strong> para concluir a seção digital <strong>Para Conferir</strong> do Capítulo {cap["numero"]}{oda_texto}.</p>
              </div>
              <div>
                <a href="https://jornada.coc.com.br/" target="_blank" rel="noopener noreferrer" class="btn-arena esmeralda">Acessar Jornada COC ↗</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>

{html_chrome_base(incluir_modal_senha=True, url_k1=k1_url)}

  <script src="{base}dados/estrutura-9ano.js"></script>
  <script src="{base}assets/js/cmat-core.js"></script>
</body>
</html>
"""


def salvar_com_seguranca(caminho: Path, conteudo: str) -> str:
    """Grava arquivo HTML respeitando a trava <!-- STATUS: PRONTO -->."""
    caminho.parent.mkdir(parents=True, exist_ok=True)
    if arquivo_esta_pronto(caminho):
        return "preservado"
    caminho.write_text(conteudo, encoding="utf-8")
    return "gerado"


def main():
    if not XLSX_PATH.exists():
        raise FileNotFoundError(f"Planilha não encontrada em: {XLSX_PATH}")

    registros = carregar_modulos_planilha()
    estrutura = agrupar_em_estrutura(registros)

    # Salva dados/estrutura-9ano.json e espelho offline dados/estrutura-9ano.js
    dados_dir = PROJETO_DIR / "dados"
    dados_dir.mkdir(parents=True, exist_ok=True)
    json_str = json.dumps(estrutura, ensure_ascii=False, indent=2)
    (dados_dir / "estrutura-9ano.json").write_text(json_str + "\n", encoding="utf-8")
    (dados_dir / "estrutura-9ano.js").write_text(
        "// Espelho offline de dados/estrutura-9ano.json gerado por scripts/gerar_esqueleto.py\n"
        f"window.CMAT_ESTRUTURA = {json_str};\n",
        encoding="utf-8",
    )

    gerados = 0
    preservados = 0

    for livro in estrutura["livros"]:
        for cap in livro["capitulos"]:
            for bloco in cap["blocos"]:
                destino = PROJETO_DIR / bloco["arquivo"]
                res = salvar_com_seguranca(destino, gerar_html_bloco(livro, cap, bloco))
                if res == "preservado":
                    preservados += 1
                else:
                    gerados += 1

            rev_destino = PROJETO_DIR / cap["revisao"]["arquivo"]
            res_rev = salvar_com_seguranca(rev_destino, gerar_html_revisao(livro, cap))
            if res_rev == "preservado":
                preservados += 1
            else:
                gerados += 1

    print(f"CMAT — Esqueleto de Livros e Capítulos concluído!")
    print(f"  • Módulos lidos: {len(registros)} (Mód. {MODULO_MIN} a {MODULO_MAX})")
    print(f"  • Arquivos HTML gerados/atualizados: {gerados}")
    print(f"  • Arquivos HTML preservados (STATUS: PRONTO): {preservados}")
    print(f"  • JSON salvo em: {dados_dir / 'estrutura-9ano.json'}")


if __name__ == "__main__":
    main()
