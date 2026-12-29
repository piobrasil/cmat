#!/usr/bin/env python3
"""
Injetor universal e idempotente da Arena ao Vivo CMAT + Slide 1 REVISÃO
para 7º Ano (L2–L6), 8º Ano (L1–L9) e 9º Ano (L1–L9).
Uso: python3 scripts/aplicar_arena_geral.py dados/arena-7ano-l2.js [dados/arena-...]
Prof. Pedro Ivo Brasil
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOGO_PATH = ROOT / "scripts" / "_arena_catalogo.json"


def carregar_catalogo():
    data = json.loads(CATALOGO_PATH.read_text(encoding="utf-8"))
    mapa = {}
    for serie, itens in data.items():
        for it in itens:
            mapa[it["id"]] = it
    return mapa


def carregar_bancos(js_files):
    script = (
        "const fs=require('fs'); global.window={CMAT_ARENA_BANCO:{}}; "
        "const files=" + json.dumps(js_files) + "; "
        "const out={}; "
        "for (const f of files) { "
        "  const before=new Set(Object.keys(window.CMAT_ARENA_BANCO)); "
        "  eval(fs.readFileSync(f,'utf8')); "
        "  for (const k of Object.keys(window.CMAT_ARENA_BANCO)) { "
        "    if (!before.has(k)) { "
        "      const v=window.CMAT_ARENA_BANCO[k]; "
        "      out[k]={file:f, revisaoSlide:v.revisaoSlide||null, hasAb:Array.isArray(v.abertura), hasFe:Array.isArray(v.fechamento)}; "
        "    } "
        "  } "
        "} "
        "console.log(JSON.stringify(out));"
    )
    res = subprocess.check_output(["node", "-e", script], cwd=str(ROOT), text=True)
    return json.loads(res)


def construir_slide_revisao(mod_id: str, rev: dict) -> str:
    pontos_html = "\n".join(
        f'              <div class="revisao-ponto">{p}</div>' for p in rev["pontos"]
    )
    return (
        f'          <!-- SLIDE 1 EXCLUSIVO: REVISÃO DA AULA PASSADA -->\n'
        f'          <div class="card card-revisao-inicial" id="slide-revisao-inicial">\n'
        f'            <div class="revisao-topo-row">\n'
        f'              <div style="min-width:220px; flex:1;">\n'
        f'                <span class="kicker" style="color:#1D4ED8;">{rev["kicker"]}</span>\n'
        f'                <h2 class="card-title" style="margin-bottom:0;">{rev["titulo"]}</h2>\n'
        f'              </div>\n'
        f'              <div class="cmat-arena-slot cmat-arena-slot-inline" data-arena-slot data-arena-compact="1" data-arena-modulo="{mod_id}" data-arena-modo="abertura"></div>\n'
        f'            </div>\n'
        f'            <div class="revisao-mapa-wrap">\n'
        f'              {rev["mapaSvg"]}\n'
        f'            </div>\n'
        f'            <div class="revisao-pontos-grid">\n'
        f'{pontos_html}\n'
        f'            </div>\n'
        f'          </div>\n\n'
    )


def injetar_em_arquivo(meta, bank_info):
    rel_html = meta["arquivo"]
    rel_js = bank_info["file"]
    mod_id = meta["id"]
    eh_opener = meta["opener"]
    path = ROOT / rel_html
    if not path.exists():
        raise FileNotFoundError(rel_html)
    html = path.read_text(encoding="utf-8")
    if "data-arena-modulo=" in html:
        return "SKIP"

    # 1) CSS no head (após cmat-jogos.css ou cmat.css)
    if "cmat-arena.css" not in html:
        if "cmat-jogos.css" in html:
            html, n = re.subn(
                r'(<link rel="stylesheet" href="\.\./\.\./assets/css/cmat-jogos\.css"[^>]*/>)',
                r'\1\n  <link rel="stylesheet" href="../../assets/css/cmat-arena.css" />',
                html,
                count=1,
            )
        else:
            html, n = re.subn(
                r'(<link rel="stylesheet" href="\.\./\.\./assets/css/cmat\.css"[^>]*/>)',
                r'\1\n  <link rel="stylesheet" href="../../assets/css/cmat-arena.css" />',
                html,
                count=1,
            )
        if n != 1:
            raise RuntimeError(f"Falha CSS em {rel_html}")

    # 2) Slide 1 REVISÃO (somente CONT)
    if not eh_opener:
        rev = bank_info.get("revisaoSlide")
        if not rev or not rev.get("mapaSvg") or len(rev.get("pontos") or []) != 3:
            raise RuntimeError(f"revisaoSlide inválido em {mod_id}")
        slide_html = construir_slide_revisao(mod_id, rev)
        m_sin = re.search(
            r'(<section class="tab-panel ativo" data-panel="sintese">\s*<div[^>]*>\s*)',
            html,
        )
        if not m_sin:
            m_sin = re.search(r'(<section class="tab-panel[^"]*" data-panel="sintese">\s*)', html)
        if not m_sin:
            raise RuntimeError(f"Marcador síntese não encontrado em {rel_html}")
        html = html[: m_sin.end()] + slide_html + html[m_sin.end() :]

    # 3) Botão de fechamento logo abaixo de Exercícios de Aplicação
    slot_fech = (
        f'\n            <div class="cmat-arena-slot" style="margin-top:0.95rem;" '
        f'data-arena-slot data-arena-modulo="{mod_id}" data-arena-modo="fechamento"></div>'
    )
    m_apl = re.search(
        r'(<div class="formula-box"[^>]*><strong[^>]*>[^<]*Exercícios de Aplicação</strong></div>)',
        html,
    )
    if not m_apl:
        # fallback: insere logo após <h2>Exercícios de Aplicação</h2> ... primeiro </div>
        m_apl = re.search(r'(Exercícios de Aplicação[\s\S]{0,260}?</div>)', html)
    if not m_apl:
        raise RuntimeError(f"Box Exercícios de Aplicação não encontrado em {rel_html}")
    html = html[: m_apl.end()] + slot_fech + html[m_apl.end() :]

    # 4) Scripts antes de </body>
    if "cmat-arena.js" not in html:
        scripts = (
            f'  <script src="../../assets/js/cmat-qrcode.js"></script>\n'
            f'  <script src="../../{rel_js}"></script>\n'
            f'  <script src="../../assets/js/cmat-arena.js"></script>\n'
            f'</body>'
        )
        html = html.replace("</body>", scripts, 1)

    path.write_text(html, encoding="utf-8")
    return "OK"


def main():
    js_files = sys.argv[1:]
    if not js_files:
        print("Uso: aplicar_arena_geral.py dados/arena-*.js")
        sys.exit(1)
    catalogo = carregar_catalogo()
    bancos = carregar_bancos(js_files)
    ok = skip = 0
    for mod_id, info in bancos.items():
        meta = catalogo.get(mod_id)
        if not meta:
            print(f"[WARN] {mod_id} não está no catálogo (pulado)")
            continue
        if not info["hasFe"]:
            raise RuntimeError(f"{mod_id} sem fechamento!")
        status = injetar_em_arquivo(meta, info)
        if status == "OK":
            ok += 1
        else:
            skip += 1
    print(f"Injetor geral concluído • OK: {ok} | SKIP: {skip} | Bancos processados: {len(js_files)}")


if __name__ == "__main__":
    main()
