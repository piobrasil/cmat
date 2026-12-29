#!/usr/bin/env python3
"""
CMAT 2027 — Migração Oficial para "Arena CMAT" (Etapa 4)
---------------------------------------------------------
• Substitui o bloco legado "Arena Kahoot!" nas 70 páginas revisao-*.html restantes
  pelo slot dinâmico <section data-arena-cap-slot="{chave}"></section>, carregando
  cmat-arena.css, dados/arena/k-*.js, mapa JS correspondente, cmat-qrcode.js,
  cmat-arena.js e cmat-arena-treino.js (garantindo cmat-perfil.js em 100% delas).
• Remove os modais legados #modal-senha-fundo das páginas revisao-*.html.
• Renomeia os rótulos visíveis "Jogo, Kahoot & Revisão", "Kahoot & Revisão" e
  "Arena Kahoot!" para "Arena CMAT" nas 3 capas, em cmat-core.js, nos módulos,
  jogos de grupo e mapas mentais.

Prof. Pedro Ivo Brasil
"""

from __future__ import annotations

import json
import re
from pathlib import Path

APP_ROOT = Path(__file__).resolve().parent.parent  # .../CMAT_2027
INDICE = json.loads((APP_ROOT / 'dados' / 'arena' / 'k-indice.json').read_text(encoding='utf-8'))
REV_TO_META = {v['revisaoHtml']: v for v in INDICE.values()}

RE_ARENA_SECTION = re.compile(
    r'<section[^>]*>\s*<div class="arena-secao-titulo">\s*<h2>\s*Arena Kahoot!\s*</h2>[\s\S]*?</section>',
    re.MULTILINE,
)
RE_MODAL_SENHA = re.compile(
    r'\s*(?:<!--[^>]*MODAL[^>]*-->\s*)?<div id="modal-senha-fundo" class="modal-fundo">[\s\S]*?</div>\s*</div>',
    re.MULTILINE,
)


def migrar_revisao(path: Path) -> bool:
    rel = path.relative_to(APP_ROOT).as_posix()
    meta = REV_TO_META.get(rel)
    if not meta:
        print(f'[AVISO] Sem metadado no índice para {rel}')
        return False

    txt = path.read_text(encoding='utf-8')
    if 'data-arena-cap-slot' in txt:
        # Só limpa modal legado se ainda existir
        novo = RE_MODAL_SENHA.sub('', txt)
        if novo != txt:
            path.write_text(novo, encoding='utf-8')
            return True
        return False

    chave = meta['chave']
    serie = meta['serie']
    arq_pub = meta['arquivoPublico']  # dados/arena/k-7ano-l01.js
    mapa_js = meta['mapaJs']          # assets/js/mapas/...

    # 1) CSS
    if 'cmat-arena.css' not in txt:
        txt = txt.replace(
            '<link rel="stylesheet" href="../../assets/css/cmat-jogos.css" />',
            '<link rel="stylesheet" href="../../assets/css/cmat-jogos.css" />\n  <link rel="stylesheet" href="../../assets/css/cmat-arena.css" />',
            1,
        )

    # 2) Título, trilha e h1
    txt = txt.replace('Jogo, Kahoot &amp; Revisão', 'Arena CMAT')
    txt = txt.replace('Kahoot &amp; Revisão', 'Arena CMAT')
    txt = re.sub(
        r'(<title>CMAT — )Revisão &amp; Desafios( • )',
        r'\1Arena CMAT\2',
        txt,
    )
    txt = re.sub(
        r'(<strong>★ )Revisão &amp; Desafios( • )',
        r'\1Arena CMAT\2',
        txt,
    )
    txt = re.sub(
        r'(<h1 class="arena-titulo">)Revisão &amp; Desafios( • )',
        r'\1Arena CMAT\2',
        txt,
    )

    # 3) Substituir seção Arena Kahoot! pelo slot dinâmico
    if not RE_ARENA_SECTION.search(txt):
        print(f'[ERRO] Seção Arena Kahoot! não encontrada em {rel}')
        return False
    txt = RE_ARENA_SECTION.sub(f'<section data-arena-cap-slot="{chave}"></section>', txt, count=1)

    # 4) Remover modal de senha legado
    txt = RE_MODAL_SENHA.sub('', txt)

    # 5) Garantir scripts exatos (substituindo bloco de scripts core)
    bloco_scripts = (
        f'  <script src="../../dados/resultados-endpoints.js"></script>\n'
        f'  <script src="../../dados/estrutura-{serie}.js"></script>\n'
        f'  <script src="../../{arq_pub}"></script>\n'
        + (f'  <script src="../../{mapa_js}"></script>\n' if mapa_js else '')
        + f'  <script src="../../assets/js/cmat-core.js"></script>\n'
        f'  <script src="../../assets/js/cmat-perfil.js"></script>\n'
        f'  <script src="../../assets/js/cmat-qrcode.js"></script>\n'
        f'  <script src="../../assets/js/cmat-arena.js"></script>\n'
        f'  <script src="../../assets/js/cmat-arena-treino.js"></script>'
    )
    pat_scripts = re.compile(
        rf'  <script src="\.\./\.\./dados/estrutura-{serie}\.js"></script>\s*'
        r'<script src="\.\./\.\./assets/js/cmat-core\.js"></script>'
        r'(?:\s*<script src="\.\./\.\./assets/js/cmat-perfil\.js"></script>)?'
    )
    if not pat_scripts.search(txt):
        print(f'[ERRO] Bloco de scripts não encontrado em {rel}')
        return False
    txt = pat_scripts.sub(bloco_scripts, txt, count=1)

    path.write_text(txt, encoding='utf-8')
    return True


def atualizar_rotulos_globais() -> int:
    alterados = 0
    substituicoes = [
        ('★ Jogo, Kahoot &amp; Revisão • ', '★ Arena CMAT &amp; Jogo • '),
        ('★ Kahoot &amp; Revisão • ', '★ Arena CMAT • '),
        ('★ Jogo, Kahoot & Revisão • ', '★ Arena CMAT & Jogo • '),
        ('★ Kahoot & Revisão • ', '★ Arena CMAT • '),
        ('Jogo, Kahoot &amp; Revisão', 'Arena CMAT &amp; Jogo'),
        ('Jogo, Kahoot & Revisão', 'Arena CMAT & Jogo'),
        ('Kahoot &amp; Revisão', 'Arena CMAT'),
        ('Kahoot & Revisão', 'Arena CMAT'),
        ('os 3 blocos da Arena Kahoot!', 'as 3 fases da Arena CMAT'),
        ('os 2 blocos da Arena Kahoot!', 'as 2 fases da Arena CMAT'),
        ('com a Arena Kahoot!', 'com a Arena CMAT'),
        ('a Arena Kahoot!', 'a Arena CMAT'),
        ('Arena Kahoot!', 'Arena CMAT'),
        ('Jogo do Grupo, Kahoot!, Estudo Guiado e Jornada', 'Jogo do Grupo, Arena CMAT, Estudo Guiado e Jornada'),
        ('Arena <em>Kahoot!</em>', '<strong>Arena CMAT</strong>'),
        ('Arena Kahoot', 'Arena CMAT'),
    ]

    alvos = [
        APP_ROOT / 'index.html',
        APP_ROOT / '7ano' / 'index.html',
        APP_ROOT / '8ano' / 'index.html',
        APP_ROOT / 'assets' / 'js' / 'cmat-core.js',
    ]
    for pasta in ('7ano', '8ano', '9ano'):
        alvos.extend(sorted((APP_ROOT / pasta).rglob('*.html')))
    alvos.extend(sorted((APP_ROOT / 'assets' / 'js' / 'mapas').glob('*.js')))
    alvos.extend(sorted((APP_ROOT / 'apresentacoes').glob('*.html')))

    vistos: set[Path] = set()
    for p in alvos:
        if p in vistos or not p.exists():
            continue
        vistos.add(p)
        txt = p.read_text(encoding='utf-8')
        orig = txt
        for antigo, novo in substituicoes:
            txt = txt.replace(antigo, novo)
        if txt != orig:
            p.write_text(txt, encoding='utf-8')
            alterados += 1
    return alterados


def main() -> int:
    revs = sorted(APP_ROOT.glob('**/revisao-*.html'))
    migradas = 0
    for p in revs:
        if migrar_revisao(p):
            migradas += 1
    rot = atualizar_rotulos_globais()
    print(f'Revisões migradas/limpas: {migradas} (de {len(revs)})')
    print(f'Arquivos com rótulos atualizados para Arena CMAT: {rot}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
