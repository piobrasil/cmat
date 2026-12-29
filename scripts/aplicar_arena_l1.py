#!/usr/bin/env python3
"""
Injeta de forma idempotente a Arena ao Vivo CMAT + Slide 1 de REVISÃO (mapa mental)
em todos os módulos do 7º Ano • Livro 1 (pula mod-03-04.html, já pronto).
Lê os objetos revisaoSlide direto de dados/arena-l1-*.js via Node.
Prof. Pedro Ivo Brasil
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MAPA_ARQUIVOS = {
    "7ef-l01-mod-01-02": ("7ano/livro-1/mod-01-02.html", "dados/arena-l1-cap1-2.js", True),
    "7ef-l01-mod-05":    ("7ano/livro-1/mod-05.html",    "dados/arena-l1-cap1-2.js", False),
    "7ef-l01-mod-06-07": ("7ano/livro-1/mod-06-07.html", "dados/arena-l1-cap1-2.js", True),
    "7ef-l01-mod-08-09": ("7ano/livro-1/mod-08-09.html", "dados/arena-l1-cap1-2.js", False),
    "7ef-l01-mod-10":    ("7ano/livro-1/mod-10.html",    "dados/arena-l1-cap1-2.js", False),

    "7ef-l01-mod-11-12": ("7ano/livro-1/mod-11-12.html", "dados/arena-l1-cap3-4.js", True),
    "7ef-l01-mod-13-14": ("7ano/livro-1/mod-13-14.html", "dados/arena-l1-cap3-4.js", False),
    "7ef-l01-mod-15":    ("7ano/livro-1/mod-15.html",    "dados/arena-l1-cap3-4.js", False),
    "7ef-l01-mod-16-17": ("7ano/livro-1/mod-16-17.html", "dados/arena-l1-cap3-4.js", True),
    "7ef-l01-mod-18-19": ("7ano/livro-1/mod-18-19.html", "dados/arena-l1-cap3-4.js", False),
    "7ef-l01-mod-20":    ("7ano/livro-1/mod-20.html",    "dados/arena-l1-cap3-4.js", False),

    "7ef-l01-mod-21-22": ("7ano/livro-1/mod-21-22.html", "dados/arena-l1-cap5-geo.js", True),
    "7ef-l01-mod-23-24": ("7ano/livro-1/mod-23-24.html", "dados/arena-l1-cap5-geo.js", False),
    "7ef-l01-mod-25":    ("7ano/livro-1/mod-25.html",    "dados/arena-l1-cap5-geo.js", False),

    "7ef-l01-geo-mod-01": ("7ano/livro-1/geo-mod-01.html", "dados/arena-l1-cap5-geo.js", True),
    "7ef-l01-geo-mod-02": ("7ano/livro-1/geo-mod-02.html", "dados/arena-l1-cap5-geo.js", False),
    "7ef-l01-geo-mod-03": ("7ano/livro-1/geo-mod-03.html", "dados/arena-l1-cap5-geo.js", False),
    "7ef-l01-geo-mod-04": ("7ano/livro-1/geo-mod-04.html", "dados/arena-l1-cap5-geo.js", False),
    "7ef-l01-geo-mod-05": ("7ano/livro-1/geo-mod-05.html", "dados/arena-l1-cap5-geo.js", False),
}


def carregar_bancos():
    js_files = sorted({v[1] for v in MAPA_ARQUIVOS.values()})
    script = (
        "const fs=require('fs'); global.window={CMAT_ARENA_BANCO:{}}; "
        + "".join(f"eval(fs.readFileSync('{f}','utf8')); " for f in js_files)
        + "console.log(JSON.stringify(Object.fromEntries(Object.entries(window.CMAT_ARENA_BANCO).map(([k,v])=>[k,{revisaoSlide:v.revisaoSlide||null,hasAb:Array.isArray(v.abertura),hasFe:Array.isArray(v.fechamento)}]))));"
    )
    out = subprocess.check_output(["node", "-e", script], cwd=str(ROOT), text=True)
    return json.loads(out)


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


def main():
    bancos = carregar_bancos()
    atualizados = 0
    for mod_id, (rel_html, rel_js, eh_opener) in MAPA_ARQUIVOS.items():
        path = ROOT / rel_html
        if not path.exists():
            print(f"[ERRO] Arquivo ausente: {rel_html}")
            sys.exit(1)
        info = bancos.get(mod_id)
        if not info or not info["hasFe"]:
            print(f"[ERRO] Banco incompleto para {mod_id}")
            sys.exit(1)

        html = path.read_text(encoding="utf-8")
        if "data-arena-modulo=" in html:
            print(f"[SKIP] {rel_html} (já possui Arena)")
            continue

        # 1) CSS no head
        if "cmat-arena.css" not in html:
            html, n = re.subn(
                r'(<link rel="stylesheet" href="\.\./\.\./assets/css/cmat-jogos\.css" />)',
                r'\1\n  <link rel="stylesheet" href="../../assets/css/cmat-arena.css" />',
                html,
                count=1,
            )
            if n != 1:
                raise RuntimeError(f"Falha ao inserir CSS em {rel_html}")

        # 2) Slide 1 de REVISÃO (somente para módulos CONT)
        if not eh_opener:
            rev = info.get("revisaoSlide")
            if not rev or not rev.get("mapaSvg") or len(rev.get("pontos") or []) != 3:
                raise RuntimeError(f"revisaoSlide inválido para {mod_id}")
            slide_html = construir_slide_revisao(mod_id, rev)
            marker = '<section class="tab-panel ativo" data-panel="sintese">\n        <div style="display:flex; flex-direction:column; gap:1rem;">\n'
            if marker not in html:
                raise RuntimeError(f"Marcador de síntese não encontrado em {rel_html}")
            html = html.replace(marker, marker + slide_html, 1)

        # 3) Botão de Revisão da Aula logo abaixo de Exercícios de Aplicação
        slot_fech = (
            f'\n            <div class="cmat-arena-slot" style="margin-top:0.95rem;" '
            f'data-arena-slot data-arena-modulo="{mod_id}" data-arena-modo="fechamento"></div>'
        )
        m_apl = re.search(r'(<div class="formula-box" style="margin:0;"><strong[^>]*>[^<]*Exercícios de Aplicação</strong></div>)', html)
        if not m_apl:
            raise RuntimeError(f"Box Exercícios de Aplicação não encontrado em {rel_html}")
        html = html[:m_apl.end()] + slot_fech + html[m_apl.end():]

        # 4) Scripts antes de </body>
        scripts_arena = (
            f'  <script src="../../assets/js/cmat-qrcode.js"></script>\n'
            f'  <script src="../../{rel_js}"></script>\n'
            f'  <script src="../../assets/js/cmat-arena.js"></script>\n'
            f'</body>'
        )
        if "cmat-arena.js" not in html:
            html = html.replace("</body>", scripts_arena, 1)

        path.write_text(html, encoding="utf-8")
        atualizados += 1
        print(f"[OK] {rel_html} ({'OPENER' if eh_opener else 'CONT + Slide 1 REVISÃO'})")

    print(f"\nConcluído: {atualizados} páginas do 7º Ano • Livro 1 atualizadas.")


if __name__ == "__main__":
    main()
