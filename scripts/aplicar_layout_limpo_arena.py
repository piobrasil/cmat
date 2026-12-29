#!/usr/bin/env python3
"""
CMAT 2027 — Rollout do Layout Limpo "Tela Limpa" para todos os 73 capítulos
----------------------------------------------------------------------------
• Opção 1: fundo claro "Tela Limpa", caixas brancas com borda #cbd5e1 e sombra leve,
  bom respiro vertical entre seções (2.35rem), zero botõezinhos nos cards de apoio.
• Campanha inteligente nas 3 séries:
    - Capítulo de fechamento da fase/setor → banner azul-marinho protagonista
    - Capítulos intermediários → faixa discreta clicável "em andamento"
• Arena CMAT limpa (data-arena-layout="limpo"): 1 botão por fase + faixa K1 compacta
  + botão único "🔒 Modo Professor".
• Apoio Rápido & Extra: cards 100% clicáveis (Mapa Mental, Estudo Guiado com roteiros
  recolhidos em <details>, Jornada COC e, no 9º Ano quando houver, Jogo do Grupo com
  micro-link "🏆 Ver Top 5" abrindo modal).
• Preserva <!-- STATUS: PRONTO --> e 100% dos links reais de cada capítulo.

Prof. Pedro Ivo Brasil
"""

from __future__ import annotations

import html as html_lib
import json
import re
from pathlib import Path

APP = Path(__file__).resolve().parent.parent  # .../CMAT_2027
INDICE = json.loads((APP / 'dados' / 'arena' / 'k-indice.json').read_text(encoding='utf-8'))
REV_TO_META = {v['revisaoHtml']: v for v in INDICE.values()}

# Nomes das fases / setores por série
VB_NOMES = {
    1: 'Fase 1', 2: 'Fase 2', 3: 'Fase 3', 4: 'Fase 4',
    5: 'Fase 5', 6: 'Fase 6', 7: 'Fase 7', 8: 'Fase 8',
    9: 'Fase 9', 10: 'Fase 10', 11: 'Fase 11', 12: 'Fase 12',
}
SF_NOMES = {
    1: 'Parque do Zero Absoluto',
    2: 'Galeria dos Espelhos Giratórios',
    3: 'Torre dos Feixes Tortos',
    4: 'Oficina da Balança',
    5: 'Feira das Proporções',
    6: 'Observatório Central',
}
# Mapeamento de capítulos para fases/setores (fechamento = protagonista)
VB_MAP = {
    1: 1, 2: 1, 3: 1, 4: 1,
    5: 2, 6: 2,
    7: 3, 8: 3,
    9: 4, 10: 4, 11: 4,
    12: 5, 13: 5,
    14: 6,
    15: 7, 16: 7,
    17: 8, 18: 8,
    19: 9,
    20: 10,
    21: 11,
    22: 12,
}
VB_CLOSING = {4, 6, 8, 11, 13, 14, 16, 18, 19, 20, 21, 22}
SF_CLOSING = {
    '7ano/livro-1/revisao-geo-cap-01.html': 1,
    '7ano/livro-2/revisao-geo-cap-02.html': 2,
    '7ano/livro-3/revisao-geo-cap-03.html': 3,
    '7ano/livro-4/revisao-geo-cap-04.html': 4,
    '7ano/livro-5/revisao-geo-cap-06.html': 5,
    '7ano/livro-6/revisao-geo-cap-07.html': 6,
}
A9_MAP = {
    1: 1, 2: 2, 3: 2, 4: 3, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5,
    11: 6, 12: 6, 13: 7, 14: 7, 15: 8, 16: 8, 17: 9, 18: 10, 19: 10,
    20: 11, 21: 11, 22: 12, 23: 12,
}
A9_CLOSING = {1, 3, 6, 8, 10, 12, 14, 16, 17, 19, 21, 23}


def extrair_campanha_info(txt: str, meta: dict, rel: str) -> dict:
    serie = meta['serie']
    cap = meta['cap']
    livro = meta['livro']

    if serie == '9ano':
        fase = A9_MAP.get(cap, 1)
        eh_close = cap in A9_CLOSING
        m_tit = re.search(r'<h3 class="fase-titulo"[^>]*>([\s\S]*?)</h3>', txt[txt.find('Arquivo 9'):]) if 'Arquivo 9' in txt else None
        m_desc = re.search(r'<p[^>]*>([\s\S]*?)</p>', txt[txt.find('Arquivo 9'):]) if 'Arquivo 9' in txt else None
        tit_raw = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m_tit.group(1))).strip() if m_tit else f'Setor {fase:02d}'
        desc_raw = re.sub(r'\s+', ' ', m_desc.group(1)).strip() if m_desc else 'Explore o mapa e avance na campanha do 9º Ano.'
        if 'Quebre o firewall' not in desc_raw and len(desc_raw) > 190:
            desc_raw = desc_raw[:185].rsplit(' ', 1)[0] + '…'
        return {
            'nome': 'Arquivo 9',
            'icone': '🗂️',
            'href': f'../arquivo-9.html?fase={fase}',
            'protagonista': eh_close,
            'pill': f'Missão • Destaque do 9º Ano' if eh_close else f'Arquivo 9 • Setor {fase:02d}',
            'titulo': f'Arquivo 9 — Setor {fase:02d}' + (f': {tit_raw.split("—")[-1].strip()}' if '—' in tit_raw else ''),
            'desc': desc_raw if eh_close else f'Este capítulo prepara você para o Setor {fase:02d} da campanha do 9º Ano.',
            'cta': f'Jogar Setor {fase:02d} →' if eh_close else 'Abrir mapa da campanha →',
        }

    if serie == '8ano':
        fase = VB_MAP.get(cap, 1)
        eh_close = cap in VB_CLOSING
        nome_fase = ''
        if 'Vila Brisa' in txt:
            trecho = txt[txt.find('Vila Brisa'):]
            m_t = re.search(r'<h3 class="fase-titulo"[^>]*>([\s\S]*?)</h3>', trecho)
            if m_t:
                nome_fase = re.sub(r'<[^>]+>', '', m_t.group(1)).strip()
        tit_hero = f'Vila Brisa — {nome_fase}' if (eh_close and nome_fase) else f'Vila Brisa — Fase {fase}'
        return {
            'nome': 'Vila Brisa',
            'icone': '🌤️',
            'href': f'../vila-brisa.html?fase={fase}',
            'protagonista': eh_close,
            'pill': 'Missão • Destaque do 8º Ano' if eh_close else f'Vila Brisa • Fase {fase}',
            'titulo': tit_hero,
            'desc': f'Você chegou ao fechamento da Fase {fase}! Encare os desafios da campanha e salve o bairro.' if eh_close else f'Fase {fase} em andamento — este capítulo faz parte do caminho até a próxima missão em Vila Brisa.',
            'cta': f'Jogar Fase {fase} →' if eh_close else 'Explorar campanha →',
        }

    # 7ano
    eh_close = rel in SF_CLOSING
    fase = SF_CLOSING[rel] if eh_close else min(6, max(1, livro))
    nome_f = SF_NOMES.get(fase, f'Fase {fase}')
    return {
        'nome': 'Sinal Fantasma',
        'icone': '📡',
        'href': f'../sinal-fantasma.html?fase={fase}',
        'protagonista': eh_close,
        'pill': 'Missão • Destaque do 7º Ano' if eh_close else f'Sinal Fantasma • Fase {fase}',
        'titulo': f'Sinal Fantasma — Fase {fase}: {nome_f}',
        'desc': f'Você concluiu o Livro {livro}! Entre na missão final e restaure mais uma área da cidade.' if eh_close else f'Fase {fase} em andamento — a missão do Livro {livro} reúne os capítulos deste volume.',
        'cta': f'Jogar Fase {fase} →' if eh_close else 'Explorar campanha →',
    }


def extrair_roteiros(txt: str) -> list[tuple[str, str]]:
    itens = []
    for m in re.finditer(
        r'<div class="roteiro-item">\s*<span>([\s\S]*?)</span>\s*<button[^>]*data-texto="([^"]*)"[^>]*>Copiar</button>',
        txt,
    ):
        vis = re.sub(r'\s+', ' ', m.group(1)).strip()
        raw = m.group(2)
        itens.append((vis, raw))
    return itens


def extrair_jogo_grupo(txt: str) -> dict | None:
    m_href = re.search(r'href="(jogo-grupo-(\d+)\.html)"', txt)
    if not m_href:
        return None
    href = m_href.group(1)
    num = m_href.group(2)
    gid = f'jogo-grupo-{num}'
    m_t = re.search(r'renderizarTop5\([^,]+,\s*[\'"][^\'"]+[\'"],\s*\{\s*titulo:\s*[\'"]([^\'"]+)[\'"]', txt)
    nome_jogo = m_t.group(1) if m_t else f'Jogo do Grupo {int(num)}'
    return {'href': href, 'num': int(num), 'gid': gid, 'nome': nome_jogo}


def render_campanha(info: dict) -> str:
    if info['protagonista']:
        return (
            f'        <!-- PROTAGONISTA: {info["nome"].upper()} -->\n'
            f'        <section class="arena-hero-campanha" aria-label="Missão {html_lib.escape(info["nome"])}">\n'
            f'          <div class="arena-hero-campanha-txt">\n'
            f'            <div><span class="arena-step-pill missao">{html_lib.escape(info["pill"])}</span></div>\n'
            f'            <h2>{info["icone"]} {html_lib.escape(info["titulo"])}</h2>\n'
            f'            <p>{html_lib.escape(info["desc"])}</p>\n'
            f'          </div>\n'
            f'          <a href="{html_lib.escape(info["href"])}" class="btn-arena ouro">{html_lib.escape(info["cta"])}</a>\n'
            f'        </section>'
        )
    return (
        f'        <!-- CAMPANHA EM ANDAMENTO -->\n'
        f'        <a href="{html_lib.escape(info["href"])}" class="arena-campanha-strip" aria-label="{html_lib.escape(info["titulo"])}">\n'
        f'          <div class="arena-campanha-strip-txt">\n'
        f'            <span class="arena-step-pill missao-soft">{html_lib.escape(info["pill"])}</span>\n'
        f'            <strong>{info["icone"]} {html_lib.escape(info["titulo"])}</strong>\n'
        f'            <span>{html_lib.escape(info["desc"])}</span>\n'
        f'          </div>\n'
        f'          <span class="arena-campanha-strip-cta">{html_lib.escape(info["cta"])}</span>\n'
        f'        </a>'
    )


def processar_pagina(path: Path) -> bool:
    rel = path.relative_to(APP).as_posix()
    meta = REV_TO_META.get(rel)
    if not meta:
        print(f'[AVISO] Sem metadado: {rel}')
        return False

    txt = path.read_text(encoding='utf-8')
    chave = meta['chave']
    cap_num = meta['cap']
    eh_geo = meta['componente'] == 'Geometria'
    titulo_cap = meta['titulo']
    mapa_arq = Path(meta['mapaHtml']).name

    # Caso especial: piloto 9º Cap. 1 já está perfeito!
    if rel == '9ano/livro-1/revisao-cap-01.html':
        return False

    # Caso especial: piloto 7º Cap. 1 — só acrescentar a faixa discreta Sinal Fantasma no topo
    if rel == '7ano/livro-1/revisao-cap-01.html':
        if 'arena-campanha-strip' in txt:
            return False
        info = extrair_campanha_info(txt, meta, rel)
        strip_html = render_campanha(info)
        novo = txt.replace(
            '        <!-- ARENA CMAT LIMPA',
            f'{strip_html}\n\n        <!-- ARENA CMAT LIMPA',
            1,
        )
        if novo != txt:
            path.write_text(novo, encoding='utf-8')
            return True
        return False

    # Extrair dados reais antes de substituir <main>...</main>
    m_nb = re.search(r'(https://notebook\.google\.com/[^"\s]+)', txt)
    nb_url = m_nb.group(1) if m_nb else ''
    m_jc = re.search(r'(https://jornada\.coc\.com\.br/[^"\s]*)', txt)
    jc_url = m_jc.group(1) if m_jc else 'https://jornada.coc.com.br/'
    roteiros = extrair_roteiros(txt)
    jogo_grp = extrair_jogo_grupo(txt) if meta['serie'] == '9ano' else None
    camp = extrair_campanha_info(txt, meta, rel)

    # Remover <main>...</main> antigo (e eventuais </div> órfãos logo após </main>)
    m_main = re.search(r'<main>[\s\S]*?</main>(?:\s*</div>)?', txt)
    if not m_main:
        print(f'[ERRO] <main> não encontrado em {rel}')
        return False

    # Descrição curta Jornada COC
    jc_desc = f'Seção digital <strong>Para Conferir</strong> de {"Geometria • " if eh_geo else ""}Capítulo {cap_num}.'

    # HTML dos roteiros recolhidos
    rot_html = ''
    if roteiros:
        linhas_rot = '\n'.join(
            f'                    <div class="roteiro-item">\n'
            f'                      <span>{vis}</span>\n'
            f'                      <button type="button" class="btn-copiar-roteiro" data-texto="{raw}">Copiar</button>\n'
            f'                    </div>'
            for vis, raw in roteiros[:3]
        )
        rot_html = (
            '\n              <div class="arena-mini-card-foot">\n'
            '                <details class="arena-roteiros-det">\n'
            f'                  <summary>Ver {min(3, len(roteiros))} perguntas para revisar</summary>\n'
            '                  <div class="arena-roteiros-lista">\n'
            f'{linhas_rot}\n'
            '                  </div>\n'
            '                </details>\n'
            '              </div>'
        )

    # Card extra do Jogo do Grupo (9º Ano)
    jogo_card_html = ''
    modal_top5_html = ''
    if jogo_grp:
        gid = jogo_grp['gid']
        jogo_card_html = (
            '\n            <div class="arena-mini-card">\n'
            f'              <a href="{jogo_grp["href"]}" class="arena-mini-card-hit">\n'
            '                <div class="arena-mini-card-hit-txt">\n'
            f'                  <h3>🕹️ Jogo do Grupo {jogo_grp["num"]} <small>(extra)</small></h3>\n'
            f'                  <p id="rev-grp-progresso">{html_lib.escape(jogo_grp["nome"].split("(")[0].strip())}</p>\n'
            '                </div>\n'
            '                <span class="arena-mini-arrow" aria-hidden="true">→</span>\n'
            '              </a>\n'
            '              <div class="arena-mini-card-foot">\n'
            '                <button type="button" id="btn-abrir-top5-grp" class="arena-mini-textlink">🏆 Ver Top 5</button>\n'
            '              </div>\n'
            '            </div>'
        )
        modal_top5_html = (
            '\n\n  <!-- ==================== MODAL TOP 5 (JOGO DO GRUPO) ==================== -->\n'
            '  <div id="modal-top5-grp-fundo" class="modal-fundo">\n'
            '    <div class="modal-caixa escuro" role="dialog" aria-modal="true" style="max-width:520px;">\n'
            f'      <div id="rev-grp-top5" data-gid="{gid}"></div>\n'
            '      <div style="display:flex;justify-content:flex-end;margin-top:0.9rem;">\n'
            '        <button type="button" id="btn-fechar-top5-grp" class="btn btn-outline" style="background:#1e293b;color:#f8fafc;border-color:#334155;">Fechar</button>\n'
            '      </div>\n'
            '    </div>\n'
            '  </div>'
        )

    h1_lbl = f'Arena CMAT • {"Geometria • " if eh_geo else ""}Capítulo {cap_num}'
    apoio_tit = 'Apoio Rápido &amp; Extra' if jogo_grp else 'Apoio Rápido'

    novo_main = (
        '<main>\n'
        '    <div class="container">\n'
        '      <div class="arena-shell arena-clean-shell">\n'
        '        <div class="arena-clean-head">\n'
        f'          <h1 class="arena-titulo">{h1_lbl}</h1>\n'
        f'          <span class="arena-clean-sub">{html_lib.escape(titulo_cap)}</span>\n'
        '        </div>\n\n'
        f'{render_campanha(camp)}\n\n'
        f'        <section data-arena-cap-slot="{chave}" data-arena-layout="limpo"></section>\n\n'
        '        <section>\n'
        '          <div class="arena-clean-sec-head" style="margin-bottom:0.55rem;">\n'
        '            <div class="arena-clean-sec-title">\n'
        '              <span class="arena-step-pill revisar">Revisar</span>\n'
        f'              <h2>{apoio_tit}</h2>\n'
        '            </div>\n'
        '          </div>\n\n'
        '          <div class="arena-apoio-grid">\n'
        '            <div class="arena-mini-card">\n'
        f'              <a href="{mapa_arq}" class="arena-mini-card-hit">\n'
        '                <div class="arena-mini-card-hit-txt">\n'
        '                  <h3>🗺️ Mapa Mental</h3>\n'
        '                  <p>Resumo visual com regras, fórmulas e exemplos.</p>\n'
        '                </div>\n'
        '                <span class="arena-mini-arrow" aria-hidden="true">→</span>\n'
        '              </a>\n'
        '            </div>\n\n'
        '            <div class="arena-mini-card">\n'
        f'              <a href="{nb_url}" target="_blank" rel="noopener noreferrer" class="arena-mini-card-hit">\n'
        '                <div class="arena-mini-card-hit-txt">\n'
        '                  <h3>📘 Estudo Guiado</h3>\n'
        '                  <p>Caderno de revisão para consultar antes da prova.</p>\n'
        '                </div>\n'
        '                <span class="arena-mini-arrow" aria-hidden="true">↗</span>\n'
        f'              </a>{rot_html}\n'
        '            </div>\n\n'
        '            <div class="arena-mini-card">\n'
        f'              <a href="{jc_url}" target="_blank" rel="noopener noreferrer" class="arena-mini-card-hit">\n'
        '                <div class="arena-mini-card-hit-txt">\n'
        '                  <h3>🌐 Jornada COC</h3>\n'
        f'                  <p>{jc_desc}</p>\n'
        '                </div>\n'
        '                <span class="arena-mini-arrow" aria-hidden="true">↗</span>\n'
        '              </a>\n'
        f'            </div>{jogo_card_html}\n'
        '          </div>\n'
        '        </section>\n'
        '      </div>\n'
        '    </div>\n'
        f'  </main>{modal_top5_html}'
    )

    novo_txt = txt[:m_main.start()] + novo_main + txt[m_main.end():]

    # Se tiver Jogo do Grupo no 9º Ano, substituir o script inline antigo pelo que liga o modal Top 5
    if jogo_grp:
        gid = jogo_grp['gid']
        nome_js = jogo_grp['nome'].replace("'", "\\'")
        novo_script = (
            '  <script>\n'
            '    (function () {\n'
            '      function atualizarCardJogo() {\n'
            '        if (!window.CMAT_PERFIL) return;\n'
            f"        window.CMAT_PERFIL.renderizarTop5('rev-grp-top5', '{gid}', {{\n"
            f"          titulo: '{nome_js}',\n"
            "          tema: 'escuro'\n"
            '        });\n'
            "        var elProg = document.getElementById('rev-grp-progresso');\n"
            '        if (elProg) {\n'
            '          var p = window.CMAT_PERFIL.carregarPerfil();\n'
            f"          var reg = p.progresso && p.progresso['{gid}'];\n"
            '          if (reg) {\n'
            "            elProg.textContent = 'Recorde: ' + reg.melhorAcertos + '/' + reg.total + ' • ' + reg.melhorPts + ' pts • ' + reg.estrelas + ' ★';\n"
            '          }\n'
            '        }\n'
            '      }\n'
            "      var btnA = document.getElementById('btn-abrir-top5-grp');\n"
            "      var btnF = document.getElementById('btn-fechar-top5-grp');\n"
            "      var fundo = document.getElementById('modal-top5-grp-fundo');\n"
            "      if (btnA && fundo) btnA.addEventListener('click', function () { fundo.classList.add('aberto'); });\n"
            "      if (btnF && fundo) btnF.addEventListener('click', function () { fundo.classList.remove('aberto'); });\n"
            "      if (fundo) fundo.addEventListener('click', function (ev) { if (ev.target === fundo) fundo.classList.remove('aberto'); });\n"
            "      document.addEventListener('DOMContentLoaded', atualizarCardJogo);\n"
            "      document.addEventListener('cmat:perfil-atualizado', atualizarCardJogo);\n"
            '    })();\n'
            '  </script>'
        )
        novo_txt = re.sub(
            r'  <script>\s*\(function \(\) \{[\s\S]*?renderizarTop5[\s\S]*?\}\)\(\);\s*</script>',
            novo_script,
            novo_txt,
            count=1,
        )

    path.write_text(novo_txt, encoding='utf-8')
    return True


def main() -> int:
    revs = sorted(APP.glob('**/revisao-*.html'))
    alteradas = 0
    for p in revs:
        if processar_pagina(p):
            alteradas += 1
    print(f'Páginas atualizadas: {alteradas} / {len(revs)}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
