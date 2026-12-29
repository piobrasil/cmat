#!/usr/bin/env python3
"""
CMAT 2027 — Extrator das 169 planilhas Kahoot! (.xlsx) para a Arena CMAT
------------------------------------------------------------------------
• Lê todas as planilhas de ../kahoots/ usando apenas stdlib do Python.
• Separa rigorosamente:
    - K2 e K3 (públicos, modo Treino + Sala): CMAT_2027/dados/arena/
      (divididos por série e livro em .js + .json para operação 100% offline / file://)
    - K1 (privado, SOMENTE Apps Script): ../k1-privado-apps-script/
      (FORA de CMAT_2027/ para nunca ser publicado no GitHub Pages!)
• Audita estrutura, alternativas, gabarito, títulos e vínculo com revisao-*.html e mapa-*.html.

Prof. Pedro Ivo Brasil
"""

from __future__ import annotations

import glob
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
FILE_RE = re.compile(
    r'^CMAT_(?P<ef>[789])EF_L(?P<livro>\d{2})_(?P<tipo_cap>[CG])(?P<cap>\d{2})_'
    r'(?P<fase>K[123])_(?P<rotulo>Sala|Revisao|Treino|Desafio)_(?P<qtd>\d+)q\.xlsx$'
)
TITLE_RE = re.compile(r'K[123]\s*[—–-]\s*(.+?)(?:\s*\([^)]*\))?\s*$')
CELL_COL_RE = re.compile(r'^([A-Z]+)')

SCRIPT_DIR = Path(__file__).resolve().parent
APP_ROOT = SCRIPT_DIR.parent                  # .../CMAT_2027
WORKSPACE_ROOT = APP_ROOT.parent              # .../CMAT-2027
KAHOOTS_DIR = WORKSPACE_ROOT / 'kahoots'
OUT_PUBLIC = APP_ROOT / 'dados' / 'arena'
OUT_PRIVATE = WORKSPACE_ROOT / 'k1-privado-apps-script'


def col_to_idx(ref: str) -> int:
    m = CELL_COL_RE.match(ref or '')
    if not m:
        return -1
    idx = 0
    for ch in m.group(1):
        idx = idx * 26 + (ord(ch) - ord('A') + 1)
    return idx - 1


def ler_xlsx(path: Path) -> tuple[str, list[dict]]:
    """Retorna (titulo_row1, lista_de_linhas_de_questoes)."""
    with zipfile.ZipFile(path) as z:
        shared_strings: list[str] = []
        if 'xl/sharedStrings.xml' in z.namelist():
            root = ET.fromstring(z.read('xl/sharedStrings.xml'))
            for si in root.findall('m:si', NS):
                partes = [
                    (t.text or '')
                    for t in si.iter('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t')
                ]
                shared_strings.append(''.join(partes))

        sheet_root = ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
        rows = sheet_root.findall('.//m:sheetData/m:row', NS)

        titulo_r1 = ''
        questoes: list[dict] = []

        for r in rows:
            rnum = int(r.attrib.get('r', '0'))
            vals: dict[int, str] = {}
            for c in r.findall('m:c', NS):
                cidx = col_to_idx(c.attrib.get('r', ''))
                if cidx < 0:
                    continue
                ctype = c.attrib.get('t')
                v_el = c.find('m:v', NS)
                is_el = c.find('m:is', NS)
                if v_el is not None and v_el.text is not None:
                    raw = shared_strings[int(v_el.text)] if ctype == 's' else v_el.text
                elif is_el is not None:
                    raw = ''.join(
                        (t.text or '')
                        for t in is_el.iter('{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t')
                    )
                else:
                    raw = ''
                vals[cidx] = re.sub(r'[ \t]+', ' ', raw).strip()

            if rnum == 1:
                titulo_r1 = vals.get(0, '') or vals.get(1, '')
                continue

            if rnum < 9:
                continue

            enunciado = vals.get(1, '')
            if not enunciado:
                continue

            alts = [vals.get(2, ''), vals.get(3, ''), vals.get(4, ''), vals.get(5, '')]
            tempo_raw = vals.get(6, '240')
            correta_raw = vals.get(7, '')
            ordem_raw = vals.get(0, str(len(questoes) + 1))

            questoes.append({
                'ordem': int(float(ordem_raw)) if ordem_raw.replace('.', '', 1).isdigit() else (len(questoes) + 1),
                'q': enunciado,
                'alts': alts,
                'tempo_planilha': int(float(tempo_raw)) if tempo_raw.replace('.', '', 1).isdigit() else 240,
                'correta_raw': correta_raw,
            })

    return titulo_r1, questoes


def extrair_titulo_limpo(titulo_r1: str) -> str:
    if not titulo_r1:
        return ''
    m = TITLE_RE.search(titulo_r1)
    if m:
        return m.group(1).strip()
    return titulo_r1.replace('Quiz template —', '').strip()


def montar_chave_cap(serie_num: str, livro_num: int, tipo_cap: str, cap_num: int) -> tuple[str, str, str]:
    """Retorna (chave_cap, rel_revisao, rel_mapa)."""
    serie = f'{serie_num}ano'
    livro_pasta = f'{serie}/livro-{livro_num}'
    if tipo_cap == 'G':
        chave = f'{serie}-l{livro_num:02d}-geo-cap-{cap_num:02d}'
        revisao = f'{livro_pasta}/revisao-geo-cap-{cap_num:02d}.html'
        mapa = f'{livro_pasta}/mapa-geo-cap-{cap_num:02d}.html'
    else:
        chave = f'{serie}-l{livro_num:02d}-cap-{cap_num:02d}'
        revisao = f'{livro_pasta}/revisao-cap-{cap_num:02d}.html'
        mapa = f'{livro_pasta}/mapa-cap-{cap_num:02d}.html'
    return chave, revisao, mapa


def localizar_mapa_js(serie: str, livro_num: int, tipo_cap: str, cap_num: int) -> str:
    mapas_dir = APP_ROOT / 'assets' / 'js' / 'mapas'
    candidatos = []
    if tipo_cap == 'G':
        candidatos.extend([
            f'mapa-{serie}-l{livro_num:02d}-geo-cap-{cap_num:02d}.js',
            f'mapa-{serie}-geo-cap-{cap_num:02d}.js',
        ])
    else:
        candidatos.extend([
            f'mapa-{serie}-l{livro_num:02d}-cap-{cap_num:02d}.js',
            f'mapa-{serie}-cap-{cap_num:02d}.js',
        ])
    for nome in candidatos:
        if (mapas_dir / nome).exists():
            return f'assets/js/mapas/{nome}'
    return ''


def main() -> int:
    arquivos = sorted(KAHOOTS_DIR.glob('*.xlsx'))
    if not arquivos:
        print(f'ERRO: nenhuma planilha encontrada em {KAHOOTS_DIR}', file=sys.stderr)
        return 1

    publicos_por_livro: dict[str, dict[str, dict]] = defaultdict(dict)
    privados_k1: dict[str, dict] = {}
    indice: dict[str, dict] = {}

    erros: list[str] = []
    avisos: list[str] = []
    totais = defaultdict(int)

    for path in arquivos:
        m = FILE_RE.match(path.name)
        if not m:
            erros.append(f'Nome fora do padrão: {path.name}')
            continue

        ef = m.group('ef')
        serie = f'{ef}ano'
        livro_num = int(m.group('livro'))
        tipo_cap = m.group('tipo_cap')
        cap_num = int(m.group('cap'))
        fase = m.group('fase')           # K1 | K2 | K3
        rotulo = m.group('rotulo')       # Sala | Revisao | Treino | Desafio
        qtd_esperada = int(m.group('qtd'))
        componente = 'Geometria' if tipo_cap == 'G' else 'Matemática'

        chave_cap, rel_rev, rel_mapa = montar_chave_cap(ef, livro_num, tipo_cap, cap_num)
        mapa_js = localizar_mapa_js(serie, livro_num, tipo_cap, cap_num)

        if not (APP_ROOT / rel_rev).exists():
            avisos.append(f'Página revisão ausente: {rel_rev} (para {path.name})')
        if not (APP_ROOT / rel_mapa).exists():
            avisos.append(f'Página mapa ausente: {rel_mapa} (para {path.name})')

        titulo_r1, rows = ler_xlsx(path)
        titulo_limpo = extrair_titulo_limpo(titulo_r1)

        if len(rows) != qtd_esperada:
            erros.append(f'{path.name}: esperava {qtd_esperada}q, encontrou {len(rows)}q')

        questoes_formatadas: list[dict] = []
        vistos_q: set[str] = set()

        for row in rows:
            c_raw = row['correta_raw'].strip()
            partes_c = [p.strip() for p in re.split(r'[,;\s]+', c_raw) if p.strip()]
            if len(partes_c) != 1 or partes_c[0] not in {'1', '2', '3', '4'}:
                erros.append(f'{path.name} Q{row["ordem"]}: gabarito inválido/múltiplo "{c_raw}"')
                correta_idx = 0
            else:
                correta_idx = int(partes_c[0]) - 1

            alts = row['alts']
            if any(not a for a in alts):
                erros.append(f'{path.name} Q{row["ordem"]}: alternativa vazia -> {alts}')

            if len(set(a.lower() for a in alts if a)) < len([a for a in alts if a]):
                avisos.append(f'{path.name} Q{row["ordem"]}: alternativas duplicadas -> {alts}')

            q_norm = row['q'].lower()
            if q_norm in vistos_q:
                avisos.append(f'{path.name} Q{row["ordem"]}: enunciado duplicado dentro do arquivo')
            vistos_q.add(q_norm)

            q_id = f'{chave_cap}-{fase.lower()}-q{row["ordem"]:02d}'
            questoes_formatadas.append({
                'id': q_id,
                'ordem': row['ordem'],
                'nivel': 'media',      # padrão até etapa de enriquecimento pedagógico
                'tempo': 60,           # padrão ágil da Arena (original na planilha: 240 s)
                'tempoPlanilha': row['tempo_planilha'],
                'modulo': '',          # será preenchido na etapa de enriquecimento
                'ramo': '',            # ramo correspondente do Mapa Mental
                'q': row['q'],
                'alts': alts,
                'correta': correta_idx,
                'res': '',             # resolução curta 1-2 linhas
            })

        totais['arquivos'] += 1
        totais['questoes'] += len(questoes_formatadas)
        totais[f'{ef}ef_{fase}'] += len(questoes_formatadas)

        meta_base = {
            'chave': chave_cap,
            'serie': serie,
            'livro': livro_num,
            'cap': cap_num,
            'componente': componente,
            'titulo': titulo_limpo,
            'revisaoHtml': rel_rev,
            'mapaHtml': rel_mapa,
            'mapaJs': mapa_js,
        }

        if chave_cap not in indice:
            indice[chave_cap] = {
                **meta_base,
                'arquivoPublico': f'dados/arena/k-{serie}-l{livro_num:02d}.js',
                'temK1': False,
                'qtdK1': 0,
                'fasesPublicas': {},
            }

        if fase == 'K1':
            indice[chave_cap]['temK1'] = True
            indice[chave_cap]['qtdK1'] = len(questoes_formatadas)
            privados_k1[chave_cap] = {
                **meta_base,
                'origem': path.name,
                'rotulo': rotulo,
                'questoes': questoes_formatadas,
            }
        else:
            livro_key = f'{serie}-l{livro_num:02d}'
            cap_pub = publicos_por_livro[livro_key].setdefault(chave_cap, {
                **meta_base,
                'fases': {},
            })
            cap_pub['fases'][fase] = {
                'codigo': fase,
                'rotulo': 'Revisão Completa' if rotulo == 'Revisao' else ('Treino' if rotulo == 'Treino' else 'Desafio'),
                'origem': path.name,
                'total': len(questoes_formatadas),
                'questoes': questoes_formatadas,
            }
            indice[chave_cap]['fasesPublicas'][fase] = {
                'rotulo': cap_pub['fases'][fase]['rotulo'],
                'total': len(questoes_formatadas),
            }

    # --- GRAVAÇÃO PÚBLICA (K2 / K3) ---
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    for livro_key in sorted(publicos_por_livro):
        dados_livro = dict(sorted(publicos_por_livro[livro_key].items()))
        json_path = OUT_PUBLIC / f'k-{livro_key}.json'
        js_path = OUT_PUBLIC / f'k-{livro_key}.js'
        payload = json.dumps(dados_livro, ensure_ascii=False, indent=2)
        json_path.write_text(payload + '\n', encoding='utf-8')
        js_content = (
            '/* CMAT — Arena CMAT (K2/K3 públicos — modo Treino e Sala com senha) */\n'
            '/* Gerado por scripts/extrair_kahoots_arena.py • NÃO contém K1! */\n'
            'window.CMAT_ARENA_K = window.CMAT_ARENA_K || {};\n'
            f'Object.assign(window.CMAT_ARENA_K, {payload});\n'
        )
        js_path.write_text(js_content, encoding='utf-8')

    indice_ord = dict(sorted(indice.items()))
    idx_json = json.dumps(indice_ord, ensure_ascii=False, indent=2)
    (OUT_PUBLIC / 'k-indice.json').write_text(idx_json + '\n', encoding='utf-8')
    (OUT_PUBLIC / 'k-indice.js').write_text(
        '/* CMAT — Índice Público da Arena CMAT (K2/K3 + metadados de presença K1) */\n'
        '/* NÃO contém perguntas nem respostas do K1! */\n'
        f'window.CMAT_ARENA_INDICE = {idx_json};\n',
        encoding='utf-8',
    )

    # --- GRAVAÇÃO PRIVADA (K1 — FORA DE CMAT_2027/) ---
    OUT_PRIVATE.mkdir(parents=True, exist_ok=True)
    k1_ord = dict(sorted(privados_k1.items()))
    (OUT_PRIVATE / 'k1-banco-completo.json').write_text(
        json.dumps(k1_ord, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )

    colunas = [
        'chave_cap', 'serie', 'livro', 'cap', 'componente', 'titulo',
        'q_id', 'ordem', 'nivel', 'tempo', 'modulo', 'ramo',
        'pergunta', 'alt_a', 'alt_b', 'alt_c', 'alt_d', 'correta_idx', 'res',
    ]
    linhas_tsv = ['\t'.join(colunas)]
    for chave_cap, cap_obj in k1_ord.items():
        for q in cap_obj['questoes']:
            def limpa(s: object) -> str:
                return str(s if s is not None else '').replace('\t', ' ').replace('\r', ' ').replace('\n', ' ')
            vals = [
                chave_cap, cap_obj['serie'], cap_obj['livro'], cap_obj['cap'],
                cap_obj['componente'], cap_obj['titulo'],
                q['id'], q['ordem'], q['nivel'], q['tempo'], q['modulo'], q['ramo'],
                q['q'], q['alts'][0], q['alts'][1], q['alts'][2], q['alts'][3],
                q['correta'], q['res'],
            ]
            linhas_tsv.append('\t'.join(limpa(v) for v in vals))
    (OUT_PRIVATE / 'k1-importar-sheets.tsv').write_text('\n'.join(linhas_tsv) + '\n', encoding='utf-8')

    readme_priv = (
        '# CMAT 2027 — Banco K1 PRIVADO (NÃO PUBLICAR NO GITHUB PAGES)\n\n'
        '> **ATENÇÃO:** Esta pasta fica propositalmente **FORA** de `CMAT_2027/`.\n'
        '> **NUNCA** copie estes arquivos para o repositório público `piobrasil/cmat`.\n\n'
        '## Arquivos gerados\n'
        '- `k1-banco-completo.json`: 73 capítulos K1 (730 questões) em JSON estruturado.\n'
        '- `k1-importar-sheets.tsv`: tabela pronta para importar na aba privada `ArenaK1`\n'
        '  da planilha do Apps Script (servida apenas após validação de `SENHA_PROF_ARENA`).\n'
    )
    (OUT_PRIVATE / 'README.md').write_text(readme_priv, encoding='utf-8')

    # --- RELATÓRIO ---
    print('=== EXTRAÇÃO CONCLUÍDA ===')
    print(f'Arquivos lidos : {totais["arquivos"]}')
    print(f'Total questões : {totais["questoes"]}')
    print(f'Capítulos      : {len(indice_ord)}')
    print(f'Livros públicos: {len(publicos_por_livro)} (arquivos .js/.json em {OUT_PUBLIC})')
    print(f'Capítulos K1   : {len(k1_ord)} (privado em {OUT_PRIVATE})')
    for k in sorted(k for k in totais if k[0].isdigit()):
        print(f'  {k}: {totais[k]}q')

    if avisos:
        print(f'\nAVISOS ({len(avisos)}):')
        for a in avisos[:30]:
            print('  [AVISO]', a)
        if len(avisos) > 30:
            print(f'  ... e mais {len(avisos) - 30} aviso(s).')

    if erros:
        print(f'\nERROS ({len(erros)}):')
        for e in erros[:30]:
            print('  [ERRO]', e)
        return 2

    print('\nOK — ZERO erros estruturais!')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
