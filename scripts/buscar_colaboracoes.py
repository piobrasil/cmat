#!/usr/bin/env python3
"""
CMAT — Busca e baixa relatos APROVADOS na planilha de Colaboradores
para aplicação rápida de correções no site (via terminal ou Antigravity).

Uso:
  python3 CMAT_2027/scripts/buscar_colaboracoes.py
  python3 CMAT_2027/scripts/buscar_colaboracoes.py --marcar-corrigido COL-20261215-184500-123
"""

import argparse
import json
import re
import subprocess
import sys
import urllib.parse
from pathlib import Path

RAIZ_CMAT = Path(__file__).resolve().parent.parent
ARQ_JS = RAIZ_CMAT / 'assets' / 'js' / 'cmat-colaboradores.js'


def ler_url_colaboradores() -> str:
    if not ARQ_JS.exists():
        return ''
    texto = ARQ_JS.read_text(encoding='utf-8')
    m = re.search(r"var\s+URL_COLABORADORES\s*=\s*['\"]([^'\"]*)['\"]", texto)
    return m.group(1).strip() if m else ''


def requisitar_json(url: str, payload: dict = None) -> dict:
    cmd = ['curl', '-fsSL', '--max-time', '25']
    if payload is not None:
        cmd += ['-X', 'POST', '-H', 'Content-Type: text/plain;charset=utf-8', '-d', json.dumps(payload)]
    cmd.append(url)
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        print(f"Erro ao conectar ao Apps Script: {proc.stderr.strip()}")
        sys.exit(1)
    try:
        return json.loads(proc.stdout)
    except json.JSONDecodeError:
        print(f"Resposta inesperada do servidor:\n{proc.stdout[:400]}")
        sys.exit(1)


def listar_pendentes(url: str, senha: str) -> None:
    sep = '&' if '?' in url else '?'
    full_url = f"{url}{sep}acao=pendentes_correcao&senha={urllib.parse.quote(senha)}"
    dados = requisitar_json(full_url)

    if not dados.get('ok'):
        print(f"Erro: {dados.get('erro', 'Falha desconhecida')}")
        sys.exit(1)

    pendentes = dados.get('pendentes') or []
    if not pendentes:
        print('Nenhuma colaboração aprovada pendente de correção.')
        return

    print(f'=== {len(pendentes)} colaboração(ões) aprovada(s) aguardando correção ===\n')
    for item in pendentes:
        print(f"ID:        {item.get('id')}")
        print(f"Data:      {item.get('data')}  |  Autor: {item.get('nome_publico')} ({item.get('turma')})")
        print(f"Série:     {item.get('serie')}  |  Página: {item.get('pagina')}")
        print(f"Tipo:      {item.get('tipo_erro')}")
        print(f"Descrição: {item.get('descricao')}")
        if item.get('parecer_ia'):
            print(f"Parecer:   {item.get('parecer_ia')}")
        print('-' * 65)


def marcar_corrigido(url: str, senha: str, relato_id: str) -> None:
    dados = requisitar_json(url, {
        'acao': 'marcar_corrigido',
        'senha': senha,
        'id': relato_id
    })

    if not dados.get('ok'):
        print(f"Erro: {dados.get('erro', 'Falha desconhecida')}")
        sys.exit(1)
    print(f"Relato {relato_id} marcado como Corrigido na planilha.")


def main() -> None:
    parser = argparse.ArgumentParser(description='Gerenciar colaborações aprovadas da CMAT.')
    parser.add_argument('--senha', default='cmat', help='Senha do professor (padrão: cmat)')
    parser.add_argument('--url', default='', help='URL /exec do Apps Script de Colaboradores (opcional)')
    parser.add_argument('--marcar-corrigido', dest='corrigido_id', default='', help='ID do relato já corrigido')
    args = parser.parse_args()

    url = args.url.strip() or ler_url_colaboradores()
    if not url:
        print('URL_COLABORADORES ainda não foi configurada em CMAT_2027/assets/js/cmat-colaboradores.js.')
        sys.exit(1)

    if args.corrigido_id:
        marcar_corrigido(url, args.senha, args.corrigido_id.strip())
    else:
        listar_pendentes(url, args.senha)


if __name__ == '__main__':
    main()
