# -*- coding: utf-8 -*-
"""Gerador das páginas oficiais do 7º Ano — Livro 1 (Matemática Caps. 1–5 + Geometria Cap. 1)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def render_aula(cfg):
    ref = cfg["ref"]
    comp = cfg["comp"]
    cap_label = f"{'Geo ' if comp == 'Geometria' else ''}Cap. {cfg['cap_num']} — {cfg['cap_titulo']}"
    badge_comp = "badge-purple" if comp == "Geometria" else "badge-green"
    cards_html = ""
    for i in range(0, len(cfg["cards"]), 2):
        pair = cfg["cards"][i:i+2]
        cards_html += '          <div class="grid-2">\n'
        for c in pair:
            ex = f'\n              <div class="exemplo-box">{c["exemplo"]}</div>' if c.get("exemplo") else ""
            cards_html += f'''            <div class="card">
              <span class="kicker">{c["kicker"]}</span>
              <h2 class="card-title">{c["titulo"]}</h2>
              <p class="text-sec">{c["texto"]}</p>
              <div class="formula-box">
                <div class="m-expr m-expr-md"><span>{c["formula"]}</span></div>
                <div class="formula-nota">{c["nota"]}</div>
              </div>{ex}
            </div>\n'''
        cards_html += '          </div>\n'

    passos_html = ""
    for idx, p in enumerate(cfg["passos"], 1):
        cls = "passo conclusao" if idx == len(cfg["passos"]) else "passo"
        passos_html += f'            <div id="passo-{idx}" class="{cls}">{p}</div>\n'

    atv_id = f"7ef-l{cfg['livro']:02d}-{cfg['id']}"
    link_cod = f"7L{cfg['livro']:02d}-{'G' if comp=='Geometria' else 'C'}{cfg['cap_num']:02d}-{cfg['id'].upper()}"

    return f'''<!-- STATUS: PRONTO -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CMAT — {cfg["titulo"]} ({ref})</title>
  <link rel="stylesheet" href="../../assets/css/cmat.css" />
  <link rel="stylesheet" href="../../assets/css/cmat-jogos.css" />
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
  <link rel="icon" type="image/png" href="../../favicon.png" />
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png" />
</head>
<body data-base="../../" data-serie="7ano" data-pagina="7ano/livro-{cfg['livro']}/{cfg['id']}.html" data-aba-inicial="sintese">

  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação" title="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="brand-group">
        <a href="../index.html" class="brand-link" title="Início — CMAT 7º Ano">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L12 5l8 14H4z"></path><circle cx="12" cy="14" r="2" fill="currentColor"></circle></svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>
        <span class="trilha-sep" aria-hidden="true">|</span>
        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">
          <span>7º Ano</span><span>›</span><span>Livro {cfg['livro']}</span><span>›</span><strong>{cfg['trilha']}</strong>
        </nav>
      </div>
    </div>
    <button id="btn-projetor" class="btn-projetor" type="button" title="Amplia a tipografia e ativa tela cheia para projeção em sala">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>
      <span id="lbl-projetor">Modo Projetor</span>
    </button>
  </header>

  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — 7º Ano">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">CMAT • 7º Ano</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">Livro {cfg['livro']} • {cap_label}</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>
    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • 7º Ano</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>

  <main>
    <div class="container">
      <section class="tela-header">
        <div class="badges">
          <span class="badge badge-blue">{ref}</span>
          <span class="badge {badge_comp}">{comp} • Capítulo {cfg['cap_num']} — {cfg['cap_titulo']}</span>
          <span class="badge badge-muted">{cfg['aulas']}</span>
        </div>
        <h1 class="tela-titulo">{cfg['titulo']}</h1>
        <p class="text-sec" style="margin-top:0.35rem; max-width:860px;">{cfg['subtitulo']}</p>
        <div class="tabs-bar" role="tablist">
          <button class="tab-btn ativo" data-tab="sintese" type="button" role="tab" aria-selected="true">1. Síntese Teórica</button>
          <button class="tab-btn" data-tab="lab" type="button" role="tab" aria-selected="false">2. Laboratório Interativo</button>
          <button class="tab-btn" data-tab="tarefa" type="button" role="tab" aria-selected="false">3. Em Sala &amp; Tarefa</button>
        </div>
      </section>

      <!-- ==================== ABA 1: SÍNTESE TEÓRICA ==================== -->
      <section class="tab-panel ativo" data-panel="sintese">
        <div style="display:flex; flex-direction:column; gap:1rem;">
{cards_html}
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.85rem;">
              <div>
                <span class="kicker">Exercício Guiado Passo a Passo</span>
                <h2 class="card-title" style="margin-bottom:0;">{cfg['guia_titulo']}</h2>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
                <button id="btn-revelar-passo" class="btn btn-blue" type="button">Revelar Próximo Passo →</button>
                <button id="btn-reiniciar-passos" class="btn btn-outline" type="button">Reiniciar</button>
              </div>
            </div>
            <p style="background:var(--bg-page); padding:0.95rem 1.1rem; border-radius:var(--radius-md); border:1px solid var(--border); font-size:0.94rem;">
              {cfg['guia_enunciado']}
            </p>
{passos_html}          </div>
        </div>
      </section>

      <!-- ==================== ABA 2: LABORATÓRIO INTERATIVO ==================== -->
      <section class="tab-panel" data-panel="lab">
        <div class="card">
          <span class="kicker">Laboratório Interativo • {ref}</span>
          <h2 class="card-title">{cfg['lab_titulo']}</h2>
          <p class="text-sec" style="margin-bottom:1rem;">{cfg['lab_desc']}</p>

          <div class="lab-split">
            <div>
              <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.4rem;">Modo do Laboratório</div>
              <div class="atalhos-row" style="margin-bottom:0.8rem;">
                <button type="button" class="btn btn-outline btn-sm btn-lab-modo ativo" data-modo="explorar">1. Exploração Livre</button>
                <button type="button" class="btn btn-outline btn-sm btn-lab-modo" data-modo="desafio">2. Desafio</button>
              </div>

              <div id="painel-lab-explorar">
{cfg['lab_controls']}
                <div class="telemetria-card">
                  <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; color:var(--text-muted);">Telemetria Matemática</div>
                  <div id="tel-1" style="font-size:0.88rem; color:var(--text-main);"></div>
                  <div id="tel-2" style="font-size:0.84rem; color:var(--text-sec);"></div>
                  <div id="tel-3" style="font-size:0.84rem; color:var(--blue);"></div>
                </div>
              </div>

              <div id="painel-lab-desafio" style="display:none;">
                <div id="lab-desafio-box"></div>
                <div id="lab-top5-box" style="margin-top:0.85rem;"></div>
              </div>
            </div>

            <div class="lab-visual" style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:1rem; background:var(--bg-page); border:1px solid var(--border); border-radius:var(--radius-md);">
              <svg id="svg-lab-7ano" data-op-inicial="{cfg.get('lab_op', '')}" width="440" height="310" viewBox="0 0 440 310" style="max-width:100%; height:auto;" role="img" aria-label="{cfg['lab_titulo']}">
                <g id="camada-dinamica"></g>
                <text x="430" y="302" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== ABA 3: EM SALA & TAREFA ==================== -->
      <section class="tab-panel" data-panel="tarefa">
        <div class="grid-2">
          <div class="card">
            <span class="kicker">Em Sala de Aula</span>
            <h2 class="card-title">Exercícios de Aplicação</h2>
            <p class="text-sec" style="margin-bottom:0.85rem;">Resolva diretamente no livro físico acompanhando a projeção na CMAT durante a prática guiada em sala:</p>
            <div class="formula-box" style="margin:0;"><strong style="font-size:0.94rem;">{ref} — Exercícios de Aplicação</strong></div>
          </div>

          <div class="card" style="border-color:var(--green-border); display:flex; flex-direction:column; justify-content:space-between; gap:1rem;">
            <div>
              <span class="kicker" style="color:var(--green);">Tarefa de Casa (Google Sala de Aula)</span>
              <h2 class="card-title">Exercícios Propostos</h2>
              <p class="text-sec" style="margin-bottom:0.75rem;">Resolva à mão no livro físico e registre suas respostas finais no <strong>Formulário Google</strong> vinculado à atividade no <strong>Google Sala de Aula</strong>:</p>
              <div class="formula-box" style="margin:0 0 0.85rem; border-left-color:var(--green);"><strong style="font-size:0.94rem;">{ref} — Exercícios Propostos</strong></div>
              <div style="background:var(--green-soft); border:1px solid var(--green-border); border-radius:var(--radius-sm); padding:0.78rem 0.95rem; font-size:0.84rem; color:#14532d;">
                <strong>Atenção:</strong> A nota e o gabarito ficam ocultos até a correção coletiva em sala na aula seguinte.
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.55rem;">
              <button id="btn-registrar-tarefa" type="button" class="btn btn-green" data-link-codigo="{link_cod}">Registrar Tarefa de Casa (Google Sala de Aula)</button>
              <button id="btn-resultados-tarefa" type="button" class="btn btn-resultados-prof" data-atividade="{atv_id}">🔒 RESULTADOS DA TURMA</button>
            </div>
          </div>
        </div>
      </section>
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

  <script src="../../dados/estrutura-7ano.js"></script>
  <script src="../../assets/js/cmat-core.js"></script>
  <script src="../../assets/js/cmat-perfil.js"></script>
  <script src="../../assets/js/cmat-desafio-engine.js"></script>
  <script src="../../assets/js/labs/{cfg['lab_js']}"></script>
  <script src="../../dados/resultados-endpoints.js"></script>
  <script src="../../assets/js/cmat-resultados.js"></script>
</body>
</html>
'''

def render_revisao(cfg):
    comp = cfg["comp"]
    is_geo = comp == "Geometria"
    cap_tag = f"Geo Cap. {cfg['cap_num']}" if is_geo else f"Cap. {cfg['cap_num']}"
    cap_full = f"{'Geometria • ' if is_geo else ''}Capítulo {cfg['cap_num']}"
    k_pref = f"7L{cfg['livro']:02d}-{'G' if is_geo else 'C'}{cfg['cap_num']:02d}"
    roteiros_html = ""
    for r in cfg["roteiros"]:
        r_esc = r.replace('"', '&quot;')
        roteiros_html += f'''                <div class="roteiro-item">
                  <span>“{r}”</span>
                  <button type="button" class="btn-copiar-roteiro" data-texto="{r_esc}">Copiar</button>
                </div>\n'''

    jogo_html = ""
    if cfg.get("jogo"):
        jg = cfg["jogo"]
        jogo_html = f'''
        <section>
          <div class="arena-secao-titulo">
            <h2>Sinal Fantasma • Fase {jg['fase']}</h2>
            <span class="arena-selo">Encerramento do Livro {cfg['livro']}</span>
          </div>

          <div class="grid-2">
            <div class="base-card">
              <div>
                <span class="fase-tag ciano">RPG Híbrido • Livro {cfg['livro']} • {cfg['eixo']}</span>
                <h3 class="fase-titulo">Fase {jg['fase']} — {jg['local']}</h3>
                <p class="fase-desc">{jg['desc']}</p>
                <div style="margin-top:0.65rem; padding:0.55rem 0.78rem; border-radius:10px; background:rgba(250,204,21,0.12); border:1px solid rgba(250,204,21,0.45); color:#fde047; font-size:0.82rem; font-weight:700;">
                  💻 Jogue no computador ou no tablet para obter a melhor experiência!
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-top:0.5rem;">
                <a href="../sinal-fantasma.html?fase={jg['fase']}" class="btn-arena ciano" style="flex:1;">Jogar Sinal Fantasma — Fase {jg['fase']} →</a>
              </div>
            </div>

            <div class="base-card" style="padding:0; overflow:hidden; position:relative; min-height:220px; border-color:rgba(34,211,238,0.4);">
              <img src="../../assets/img/jogo-7ano/cenario-fase-0{jg['fase']}-interditado.jpg" alt="Cenário da Fase {jg['fase']} — {jg['local']} em Sinal Fantasma" style="width:100%; height:100%; object-fit:cover; display:block;" />
              <div style="position:absolute; inset:auto 0 0 0; padding:0.75rem 1rem; background:linear-gradient(transparent, rgba(15,23,42,0.92)); color:#f8fafc; font-size:0.82rem;">
                <strong>{jg['local']}</strong> • {jg['legenda']}
              </div>
            </div>
          </div>
        </section>
'''

    return f'''<!-- STATUS: PRONTO -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CMAT — Revisão &amp; Desafios • {cap_full} ({cfg['cap_titulo']})</title>
  <link rel="stylesheet" href="../../assets/css/cmat.css" />
  <link rel="stylesheet" href="../../assets/css/cmat-jogos.css" />
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
  <link rel="icon" type="image/png" href="../../favicon.png" />
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png" />
</head>
<body data-base="../../" data-serie="7ano" data-pagina="7ano/livro-{cfg['livro']}/{cfg['rev_id']}.html">

  <header class="topbar">
    <div class="topbar-left">
      <button id="btn-abrir-indice" class="btn-indice" type="button" aria-label="Abrir Índice de Navegação">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="brand-group">
        <a href="../index.html" class="brand-link" title="Início — CMAT 7º Ano">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L12 5l8 14H4z"></path><circle cx="12" cy="14" r="2" fill="currentColor"></circle></svg>
          </span>
          <span class="brand-code">CMAT</span>
        </a>
        <span class="trilha-sep" aria-hidden="true">|</span>
        <nav class="trilha" id="trilha-topo" aria-label="Localização atual">
          <span>7º Ano</span><span>›</span><span>Livro {cfg['livro']}</span><span>›</span><strong>★ Revisão &amp; Desafios • {cap_tag}</strong>
        </nav>
      </div>
    </div>
    <button id="btn-projetor" class="btn-projetor" type="button" title="Modo Projetor">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>
      <span id="lbl-projetor">Modo Projetor</span>
    </button>
  </header>

  <div id="gaveta-fundo" class="gaveta-fundo"></div>
  <aside id="gaveta" class="gaveta" aria-label="Índice da CMAT — 7º Ano">
    <div class="gaveta-topo">
      <div>
        <strong style="font-size: 0.96rem; display: block; color: var(--text-main);">CMAT • 7º Ano</strong>
        <span style="font-size: 0.78rem; color: var(--text-sec);">Livro {cfg['livro']} • {cap_tag} — {cfg['cap_titulo']}</span>
      </div>
      <button id="btn-fechar-indice" class="btn-fechar" type="button" aria-label="Fechar Índice">✕</button>
    </div>
    <div>
      <div class="gaveta-secao">CMAT — Central de Matemática • 7º Ano</div>
      <div id="gaveta-lista"></div>
    </div>
  </aside>

  <main>
    <div class="container">
      <div class="arena-shell">
        <div class="arena-header-limpo">
          <h1 class="arena-titulo">Revisão &amp; Desafios • {cap_full}</h1>
        </div>
{jogo_html}
        <section>
          <div class="arena-secao-titulo">
            <h2>Arena Kahoot!</h2>
            <span class="arena-selo">2 Fases • 35 questões</span>
          </div>

          <div class="grid-2">
            <div class="fase-card ouro">
              <div>
                <span class="fase-tag ouro">Fase 1 • Em Sala</span>
                <h3 class="fase-titulo">Em Sala (10 questões)</h3>
                <p class="fase-desc">Fechamento rápido de {cap_full} ({cfg['cap_titulo']}). Acesso exclusivo do professor para iniciar na projeção.</p>
              </div>
              <button id="btn-kahoot-sala" type="button" class="btn-arena ouro" data-link-codigo="{k_pref}-K1">Iniciar Jogo em Sala (Acesso do Professor)</button>
            </div>

            <div class="fase-card ciano">
              <div>
                <span class="fase-tag ciano">Fase 2 • Revisão Completa</span>
                <h3 class="fase-titulo">Revisão Completa (25 questões)</h3>
                <p class="fase-desc">Revisão abrangente disponível para praticar em casa, no celular ou no computador, consolidando todo o {cap_full} para provas internas e Avaliações Nacionais.</p>
              </div>
              <button id="btn-kahoot-revisao" type="button" class="btn-arena ciano" data-link-codigo="{k_pref}-K2">Abrir Revisão de 25 Questões</button>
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
                  <h3 class="fase-titulo">Caderno de Revisão — {cap_full}</h3>
                </div>
                <button id="btn-estudo-guiado" type="button" class="btn-arena ciano" style="width:auto; padding:0.55rem 0.95rem;" data-capitulo="{cap_full} ({cfg['cap_titulo']})" data-referencia="{cfg['ref']}" data-link-codigo="7L{cfg['livro']:02d}-CAD">Abrir Caderno de Estudo Guiado ↗</button>
              </div>
              <p class="fase-desc" style="margin-top:0;">Utilize os roteiros de revisão e as perguntas-chave abaixo para estudar de forma organizada antes das provas:</p>
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
{roteiros_html}              </div>
            </div>

            <div class="base-card">
              <div>
                <span class="fase-tag esmeralda">Jornada COC</span>
                <h3 class="fase-titulo">Seção Para Conferir — {cap_full}</h3>
                <p class="fase-desc" style="margin-top:0.5rem;">Ao finalizar <strong>{cfg['ref']}</strong>, acesse o <strong>Jornada COC</strong> para concluir a seção digital <strong>Para Conferir</strong> de {cap_full} ({cfg['cap_titulo']}).</p>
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

  <div id="modal-senha-fundo" class="modal-fundo">
    <div id="modal-senha-caixa" class="modal-caixa escuro" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-senha">
      <span class="fase-tag ouro">Acesso Restrito ao Professor</span>
      <h3 id="titulo-modal-senha" class="card-title" style="font-size: 1.15rem; margin-top: 0.25rem;">Fase 1 — Em Sala (10 questões)</h3>
      <p class="text-sec" style="font-size: 0.88rem; margin-bottom: 0.95rem;">
        Espaço reservado ao professor para iniciar o jogo na projeção. Os alunos entram utilizando o <strong>PIN</strong> projetado.
      </p>
      <form id="form-senha-kahoot">
        <label for="campo-senha-kahoot" style="font-size: 0.82rem; font-weight: 700; color: #e2e8f0;">Senha do professor:</label>
        <input id="campo-senha-kahoot" type="password" class="input-senha" placeholder="Digite a senha reservada..." autocomplete="off" />
        <div id="erro-senha" class="msg-erro">Senha incorreta. Este acesso é exclusivo do professor.</div>
        <div id="sucesso-senha" class="msg-sucesso">
          <strong>Acesso liberado!</strong> O link do Kahoot! ({k_pref}-K1) está disponível para cadastro na Planilha-Mestre de Links — 7º Ano.<br />
          <a id="link-contingencia-kahoot" data-url="https://kahoot.it/" href="https://kahoot.it/" target="_blank" rel="noopener noreferrer" class="btn-arena esmeralda" style="margin-top: 0.65rem;">Abrir Kahoot! ↗</a>
        </div>
        <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.55rem; margin-top: 1.15rem;">
          <button id="btn-cancelar-senha" type="button" class="btn btn-outline" style="background:#1e293b; color:#f8fafc; border-color:#334155;">Cancelar</button>
          <button type="submit" class="btn-arena ouro" style="width:auto; padding:0.65rem 1.15rem;">Validar e Abrir Jogo</button>
        </div>
      </form>
    </div>
  </div>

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

  <script src="../../dados/estrutura-7ano.js"></script>
  <script src="../../assets/js/cmat-core.js"></script>
  <script src="../../assets/js/cmat-perfil.js"></script>
</body>
</html>
'''

# Controls snippets for each Livro 1 lab engine
CTRL_RETA = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Ponto A na reta</span><span class="ctrl-val" id="val-int-a">−4</span></div>
                  <input type="range" id="rng-int-a" min="-10" max="10" step="1" value="-4" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Ponto B na reta</span><span class="ctrl-val purple" id="val-int-b">+3</span></div>
                  <input type="range" id="rng-int-b" class="range-purple" min="-10" max="10" step="1" value="3" />
                </div>'''

CTRL_OPS1 = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-op {'ativo' if op=='add' else ''}" data-op="add">Adição (+)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-op {'ativo' if op=='sub' else ''}" data-op="sub">Subtração (−)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-op {'ativo' if op=='mul' else ''}" data-op="mul">Multiplicação (·)</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Inteiro A</span><span class="ctrl-val" id="val-op-a">−5</span></div>
                  <input type="range" id="rng-op-a" min="-8" max="8" step="1" value="-5" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Inteiro B</span><span class="ctrl-val purple" id="val-op-b">+7</span></div>
                  <input type="range" id="rng-op-b" class="range-purple" min="-8" max="8" step="1" value="7" />
                </div>'''

CTRL_OPS2 = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-p2 {'ativo' if op=='div' else ''}" data-op="div">Divisão (÷)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-p2 {'ativo' if op=='pot' else ''}" data-op="pot">Potenciação (aⁿ)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-p2 {'ativo' if op=='raiz' else ''}" data-op="raiz">Raiz (√)</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span id="lbl-p2-a">Base / Quociente</span><span class="ctrl-val" id="val-p2-a">−3</span></div>
                  <input type="range" id="rng-p2-a" min="-8" max="8" step="1" value="-3" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span id="lbl-p2-b">Expoente / Divisor</span><span class="ctrl-val purple" id="val-p2-b">2</span></div>
                  <input type="range" id="rng-p2-b" class="range-purple" min="-5" max="5" step="1" value="2" />
                </div>'''

CTRL_FAT = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Número natural (N)</span><span class="ctrl-val" id="val-fat-n">36</span></div>
                  <input type="range" id="rng-fat-n" min="2" max="120" step="1" value="36" />
                </div>'''

CTRL_MM = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Primeiro número (A)</span><span class="ctrl-val" id="val-mm-a">12</span></div>
                  <input type="range" id="rng-mm-a" min="2" max="48" step="1" value="12" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Segundo número (B)</span><span class="ctrl-val purple" id="val-mm-b">18</span></div>
                  <input type="range" id="rng-mm-b" class="range-purple" min="2" max="48" step="1" value="18" />
                </div>'''

CTRL_SIM1 = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-sim {'ativo' if op=='eixox' else ''}" data-op="eixox">Eixo x</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-sim {'ativo' if op=='eixoy' else ''}" data-op="eixoy">Eixo y</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-sim {'ativo' if op=='origem' else ''}" data-op="origem">Origem</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-sim {'ativo' if op=='escala' else ''}" data-op="escala">Escala k</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Fator de escala (k)</span><span class="ctrl-val purple" id="val-sim-k">2</span></div>
                  <input type="range" id="rng-sim-k" class="range-purple" min="0.5" max="2.5" step="0.5" value="2" />
                </div>'''

EIXO1 = "O ser humano e o mundo"

AULAS_L1 = [
    # Cap 1 - Números inteiros
    dict(livro=1, comp="Matemática", cap_num=1, cap_titulo="Números inteiros", id="mod-01-02", trilha="Módulos 1–2", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 1 e 2", titulo="Conjunto dos números inteiros",
         subtitulo="Origem e usos cotidianos dos números positivos e negativos (temperaturas, altitudes, saldos) e representação do conjunto ℤ na reta numérica.",
         cards=[
             dict(kicker="O Conjunto ℤ", titulo="Expandindo os Naturais", texto="Para representar dívidas, temperaturas abaixo de zero e profundidades, ampliamos ℕ com os números negativos:", formula="ℤ = {…, −3, −2, −1, 0, +1, +2, +3, …}", nota="Todo número natural é também inteiro (ℕ ⊂ ℤ). O zero (0) não é positivo nem negativo.", exemplo="<strong>Subconjuntos:</strong> ℤ* (sem o zero), ℤ<sub>+</sub> (não negativos) e ℤ<sub>−</sub> (não positivos)."),
             dict(kicker="Reta Numérica", titulo="Origem e Orientação", texto="Na reta numérica inteira, o ponto 0 é a origem; à direita ficam os positivos e à esquerda, os negativos:", formula="… < −3 < −2 < −1 < 0 < +1 < +2 < +3 < …", nota="Quanto mais à direita um número está na reta, maior ele é.", exemplo="<strong>Exemplo:</strong> 2º subsolo = −2; altitude de 500 m = +500; nível do mar = 0.")
         ],
         guia_titulo="Interpretando Variações com Números Inteiros",
         guia_enunciado="Em uma expedição, um mergulhador desce até <strong>18 m abaixo do nível do mar</strong> e depois sobe <strong>7 m</strong>. Represente cada posição como número inteiro.",
         passos=[
             "<strong>Passo 1 — Definir o referencial zero:</strong><br/>O nível do mar corresponde à cota <span class='m-expr'>0 m</span>.",
             "<strong>Passo 2 — Posição inicial (abaixo do nível do mar):</strong><br/>18 m abaixo do zero é representado por <span class='m-expr'>−18 m</span>.",
             "<strong>Passo 3 — Aplicar a subida de 7 m:</strong><br/>Subir 7 m aproxima o mergulhador da superfície: <span class='m-expr'>−18 + 7 = −11 m</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Posição final: −11 m (11 metros abaixo do nível do mar).</span>"
         ],
         lab_titulo="Explorador da Reta Numérica em ℤ", lab_desc="Mova os pontos A e B na reta numérica para observar posições, opostos, módulos e distâncias.",
         lab_controls=CTRL_RETA, lab_js="lab-7ano-inteiros-reta.js"),

    dict(livro=1, comp="Matemática", cap_num=1, cap_titulo="Números inteiros", id="mod-03-04", trilha="Módulos 3–4", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 3 e 4", titulo="Números opostos e valor absoluto",
         subtitulo="Números simétricos em relação à origem (0) e conceito de módulo (valor absoluto) como distância até o zero.",
         cards=[
             dict(kicker="Simetria na Reta", titulo="Números Opostos ou Simétricos", texto="Dois números inteiros são opostos quando estão à mesma distância do zero, mas em lados contrários:", formula="oposto(+a) = −a &nbsp;•&nbsp; oposto(−a) = +a", nota="A soma de qualquer número inteiro com o seu oposto é sempre igual a zero: a + (−a) = 0.", exemplo="<strong>Exemplo:</strong> O oposto de −9 é +9; o oposto de +14 é −14."),
             dict(kicker="Distância ao Zero", titulo="Valor Absoluto (Módulo)", texto="O módulo de um inteiro x, indicado por |x|, é a distância do ponto x até a origem 0 na reta numérica:", formula="|−7| = 7 &nbsp;•&nbsp; |+7| = 7 &nbsp;•&nbsp; |0| = 0", nota="Como representa distância, o valor absoluto nunca é negativo (|x| ≥ 0).", exemplo="<strong>Atenção:</strong> −|−5| = −5, pois o sinal negativo está fora das barras do módulo.")
         ],
         guia_titulo="Expressão com Módulos e Opostos",
         guia_enunciado="Determine o valor de <strong>A = |−15| + |+8| − |−10|</strong> e indique o <strong>oposto</strong> do resultado encontrado.",
         passos=[
             "<strong>Passo 1 — Calcular cada módulo separadamente:</strong><br/><span class='m-expr'>|−15| = 15</span>, <span class='m-expr'>|+8| = 8</span> e <span class='m-expr'>|−10| = 10</span>.",
             "<strong>Passo 2 — Substituir na expressão:</strong><br/><span class='m-expr'>A = 15 + 8 − 10</span>.",
             "<strong>Passo 3 — Efetuar as operações:</strong><br/><span class='m-expr'>A = 23 − 10 = +13</span>.",
             "<strong>Passo 4 — Encontrar o oposto de A:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>A = +13 e seu oposto é −13.</span>"
         ],
         lab_titulo="Reta dos Opostos e Módulo |A|", lab_desc="Observe o arco pontilhado que mede |A| (distância ao zero) e o ponto simétrico −A espelhado na origem.",
         lab_controls=CTRL_RETA, lab_js="lab-7ano-inteiros-reta.js"),

    dict(livro=1, comp="Matemática", cap_num=1, cap_titulo="Números inteiros", id="mod-05", trilha="Módulo 5", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulo 5", titulo="Comparação entre números inteiros",
         subtitulo="Ordenação crescente e decrescente em ℤ, uso dos sinais < e > e identificação de antecessor e sucessor.",
         cards=[
             dict(kicker="Ordenação em ℤ", titulo="Regra da Reta Numérica", texto="Entre dois inteiros quaisquer, o maior é sempre aquele que aparece mais à direita na reta:", formula="−10 < −3 < 0 < +2 < +9", nota="Entre dois negativos, o maior é o que tem menor valor absoluto (está mais perto do zero).", exemplo="<strong>Exemplo:</strong> −2 > −8, pois −2 está mais à direita que −8."),
             dict(kicker="Vizinhos na Reta", titulo="Antecessor e Sucessor", texto="Para todo número inteiro n, seu antecessor é n − 1 (à esquerda) e seu sucessor é n + 1 (à direita):", formula="antecessor(−6) = −7 &nbsp;•&nbsp; sucessor(−6) = −5", nota="Cuidado clássico: o antecessor de −6 é −7 (e não −5!).")
         ],
         guia_titulo="Ordenando Temperaturas Mínimas",
         guia_enunciado="Quatro cidades registraram as temperaturas <strong>−12 °C, +3 °C, −4 °C e −1 °C</strong>. Ordene-as da mais fria para a mais quente e indique a diferença entre a maior e a menor.",
         passos=[
             "<strong>Passo 1 — Localizar na reta numérica:</strong><br/>Da esquerda (mais fria) para a direita (mais quente): −12, −4, −1, +3.",
             "<strong>Passo 2 — Escrever a desigualdade crescente:</strong><br/><span class='m-expr'>−12 °C < −4 °C < −1 °C < +3 °C</span>.",
             "<strong>Passo 3 — Medir a amplitude térmica:</strong><br/>De −12 até 0 são 12 °C; de 0 até +3 são mais 3 °C.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Ordem: −12, −4, −1, +3 • Amplitude: 15 °C.</span>"
         ],
         lab_titulo="Comparador Interativo de Inteiros", lab_desc="Compare A e B em tempo real na reta numérica e confira a distância |A − B| entre eles.",
         lab_controls=CTRL_RETA, lab_js="lab-7ano-inteiros-reta.js"),

    # Cap 2 - Operações com números inteiros (I)
    dict(livro=1, comp="Matemática", cap_num=2, cap_titulo="Operações com números inteiros (I)", id="mod-06-07", trilha="Módulos 6–7", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 6 e 7", titulo="Adição de números inteiros",
         subtitulo="Adição com sinais iguais e sinais diferentes, interpretação vetorial na reta numérica e propriedades da adição em ℤ.",
         cards=[
             dict(kicker="Adição em ℤ", titulo="Sinais Iguais vs. Sinais Diferentes", texto="A soma de inteiros segue duas regras diretas ligadas ao ganho (+) e à perda (−):", formula="(−4) + (−6) = −10 &nbsp;•&nbsp; (−9) + (+4) = −5", nota="Sinais iguais: soma os módulos e mantém o sinal. Sinais diferentes: subtrai os módulos e prevalece o sinal do maior módulo.", exemplo="<strong>Dica:</strong> Pense em saldo bancário: dever 9 e depositar 4 deixa saldo de −5."),
             dict(kicker="Propriedades", titulo="Elemento Neutro e Oposto", texto="A adição em ℤ é comutativa, associativa, possui elemento neutro (0) e todo inteiro tem elemento oposto:", formula="a + 0 = a &nbsp;•&nbsp; a + (−a) = 0", nota="Agrupar parcelas opostas simplifica somas longas instantaneamente!")
         ],
         guia_titulo="Soma Algébrica de Várias Parcelas",
         guia_enunciado="Calcule <strong>(−14) + (+9) + (+14) + (−21) + (+6)</strong> usando as propriedades da adição.",
         passos=[
             "<strong>Passo 1 — Cancelar parcelas opostas:</strong><br/><span class='m-expr'>(−14) + (+14) = 0</span>.",
             "<strong>Passo 2 — Agrupar positivos e negativos restantes:</strong><br/>Positivos: <span class='m-expr'>(+9) + (+6) = +15</span>; Negativos: <span class='m-expr'>−21</span>.",
             "<strong>Passo 3 — Somar os resultados com sinais diferentes:</strong><br/><span class='m-expr'>(+15) + (−21) = −(21 − 15)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado final: −6.</span>"
         ],
         lab_titulo="Simulador de Saltos na Reta (Adição em ℤ)", lab_desc="Visualize a adição como dois deslocamentos consecutivos na reta numérica.",
         lab_controls=CTRL_OPS1("add"), lab_op="add", lab_js="lab-7ano-ops-inteiros1.js"),

    dict(livro=1, comp="Matemática", cap_num=2, cap_titulo="Operações com números inteiros (I)", id="mod-08-09", trilha="Módulos 8–9", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 8 e 9", titulo="Subtração de números inteiros",
         subtitulo="Subtração como adição do número oposto, eliminação de parênteses e variação entre dois estados inteiros.",
         cards=[
             dict(kicker="Definição Rigorosa", titulo="Subtrair é Somar o Oposto", texto="Para subtrair um número inteiro b de a, adicionamos a ao oposto de b:", formula="a − b = a + (−b)", nota="Sinal negativo antes de parênteses inverte o sinal de quem está dentro: −(−b) = +b e −(+b) = −b.", exemplo="<strong>Exemplo:</strong> (+5) − (−8) = 5 + 8 = +13."),
             dict(kicker="Variação", titulo="Diferença de Temperaturas e Altitudes", texto="A variação de um estado inicial para um estado final é sempre Final − Inicial:", formula="Δ = T<sub>final</sub> − T<sub>inicial</sub>", nota="Se a temperatura foi de −6 °C para +4 °C, a variação foi (+4) − (−6) = +10 °C.")
         ],
         guia_titulo="Eliminando Parênteses na Subtração",
         guia_enunciado="Calcule o valor de <strong>(−12) − (−19) − (+11)</strong>.",
         passos=[
             "<strong>Passo 1 — Transformar cada subtração em soma do oposto:</strong><br/><span class='m-expr'>−(−19) = +19</span> e <span class='m-expr'>−(+11) = −11</span>.",
             "<strong>Passo 2 — Reescrever sem parênteses:</strong><br/><span class='m-expr'>−12 + 19 − 11</span>.",
             "<strong>Passo 3 — Agrupar negativos e somar com o positivo:</strong><br/><span class='m-expr'>−23 + 19</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado final: −4.</span>"
         ],
         lab_titulo="Simulador de Subtração na Reta", lab_desc="Veja como subtrair B equivale a inverter o sentido do salto (somar −B) na reta numérica.",
         lab_controls=CTRL_OPS1("sub"), lab_op="sub", lab_js="lab-7ano-ops-inteiros1.js"),

    dict(livro=1, comp="Matemática", cap_num=2, cap_titulo="Operações com números inteiros (I)", id="mod-10", trilha="Módulo 10", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulo 10", titulo="Multiplicação de números inteiros",
         subtitulo="Regra de sinais na multiplicação, produtos com vários fatores negativos e propriedade distributiva.",
         cards=[
             dict(kicker="Regra de Sinais", titulo="Produto de Dois Inteiros", texto="Multiplicamos os módulos normalmente e definimos o sinal pela comparação dos sinais dos fatores:", formula="(+)·(+) = + &nbsp;|&nbsp; (−)·(−) = + &nbsp;|&nbsp; (+)·(−) = −", nota="Sinais iguais ⇒ resultado positivo (+). Sinais diferentes ⇒ resultado negativo (−).", exemplo="<strong>Exemplo:</strong> (−7) · (−4) = +28; (+6) · (−5) = −30."),
             dict(kicker="Vários Fatores", titulo="Contagem de Fatores Negativos", texto="Em um produto de vários inteiros não nulos, basta contar quantos fatores são negativos:", formula="Nº par de (−) ⇒ (+) &nbsp;•&nbsp; Nº ímpar de (−) ⇒ (−)", nota="Se qualquer fator for zero, o produto inteiro anula-se (= 0).")
         ],
         guia_titulo="Produto com Quatro Fatores Inteiros",
         guia_enunciado="Calcule <strong>(−2) · (+5) · (−3) · (−4)</strong>.",
         passos=[
             "<strong>Passo 1 — Contar os fatores negativos:</strong><br/>Há <strong>3</strong> fatores negativos (−2, −3 e −4). Como 3 é ímpar, o sinal final será <strong>negativo (−)</strong>.",
             "<strong>Passo 2 — Multiplicar os módulos:</strong><br/><span class='m-expr'>2 · 5 · 3 · 4 = 10 · 12 = 120</span>.",
             "<strong>Passo 3 — Reunir sinal e módulo:</strong><br/><span class='m-expr'>−120</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Produto final: −120.</span>"
         ],
         lab_titulo="Painel de Multiplicação e Regra de Sinais", lab_desc="Teste combinações de fatores positivos, negativos e zero para observar a regra de sinais.",
         lab_controls=CTRL_OPS1("mul"), lab_op="mul", lab_js="lab-7ano-ops-inteiros1.js"),

    # Cap 3 - Operações com números inteiros (II)
    dict(livro=1, comp="Matemática", cap_num=3, cap_titulo="Operações com números inteiros (II)", id="mod-11-12", trilha="Módulos 11–12", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 11 e 12", titulo="Divisão de números inteiros",
         subtitulo="Divisão exata em ℤ, regra de sinais do quociente e impossibilidade da divisão por zero.",
         cards=[
             dict(kicker="Divisão Exata", titulo="Operação Inversa da Multiplicação", texto="Dividir a por b (com b ≠ 0) significa encontrar o inteiro q tal que q · b = a:", formula="(−36) ÷ (+9) = −4 &nbsp;pois&nbsp; (−4)·(+9) = −36", nota="A regra de sinais é idêntica à da multiplicação: sinais iguais (+), sinais diferentes (−)."),
             dict(kicker="Restrições em ℤ", titulo="Zero no Dividendo vs. Zero no Divisor", texto="Zero dividido por qualquer inteiro não nulo é zero, mas dividir por zero é impossível:", formula="0 ÷ (−5) = 0 &nbsp;•&nbsp; (−5) ÷ 0 = ∄ (impossível)", nota="Além disso, nem toda divisão entre inteiros resulta em inteiro (ex.: 7 ÷ 2 ∉ ℤ).")
         ],
         guia_titulo="Divisão Sucessiva com Sinais",
         guia_enunciado="Determine o valor de <strong>[(−96) ÷ (+8)] ÷ (−4)</strong>.",
         passos=[
             "<strong>Passo 1 — Resolver a divisão interna:</strong><br/><span class='m-expr'>(−96) ÷ (+8) = −12</span> (sinais diferentes ⇒ negativo).",
             "<strong>Passo 2 — Efetuar a segunda divisão:</strong><br/><span class='m-expr'>(−12) ÷ (−4)</span>.",
             "<strong>Passo 3 — Aplicar a regra de sinais:</strong><br/>Sinais iguais ⇒ quociente positivo: <span class='m-expr'>12 ÷ 4 = +3</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado final: +3.</span>"
         ],
         lab_titulo="Laboratório de Divisão Exata em ℤ", lab_desc="Explore divisões exatas, sinais do quociente e a prova real pela multiplicação.",
         lab_controls=CTRL_OPS2("div"), lab_op="div", lab_js="lab-7ano-ops-inteiros2.js"),

    dict(livro=1, comp="Matemática", cap_num=3, cap_titulo="Operações com números inteiros (II)", id="mod-13-14", trilha="Módulos 13–14", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 13 e 14", titulo="Potenciação de números inteiros",
         subtitulo="Base negativa com expoente par e ímpar, diferença crucial entre (−a)ⁿ e −aⁿ e propriedades das potências.",
         cards=[
             dict(kicker="Paridade do Expoente", titulo="Base Negativa com Parênteses", texto="Quando a base negativa está entre parênteses, o sinal também é repetido na multiplicação:", formula="(−3)<sup>2</sup> = +9 &nbsp;•&nbsp; (−3)<sup>3</sup> = −27", nota="Expoente PAR ⇒ resultado positivo. Expoente ÍMPAR ⇒ conserva o sinal da base.", exemplo="<strong>Armadilha clássica:</strong> (−4)<sup>2</sup> = +16, mas −4<sup>2</sup> = −(4·4) = −16!"),
             dict(kicker="Propriedades", titulo="Mesma Base e Expoentes Especiais", texto="Para a ≠ 0 e expoentes naturais m, n:", formula="a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup> &nbsp;•&nbsp; a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup> &nbsp;•&nbsp; (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>", nota="Casos especiais: a<sup>1</sup> = a e a<sup>0</sup> = 1 (para todo a ≠ 0).")
         ],
         guia_titulo="Comparando (−a)ⁿ e −aⁿ em uma Expressão",
         guia_enunciado="Calcule o valor de <strong>(−2)<sup>4</sup> − 2<sup>4</sup> + (−3)<sup>3</sup></strong>.",
         passos=[
             "<strong>Passo 1 — Calcular (−2)⁴ (com parênteses):</strong><br/>Expoente par: <span class='m-expr'>(−2)<sup>4</sup> = +16</span>.",
             "<strong>Passo 2 — Calcular −2⁴ (sem parênteses):</strong><br/>O expoente atua só no 2: <span class='m-expr'>−2<sup>4</sup> = −16</span>.",
             "<strong>Passo 3 — Calcular (−3)³:</strong><br/>Expoente ímpar: <span class='m-expr'>(−3)<sup>3</sup> = −27</span>.",
             "<strong>Passo 4 — Somar tudo:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>16 − 16 + (−27) = −27.</span>"
         ],
         lab_titulo="Comparador de Potências: (−a)ⁿ vs. −aⁿ", lab_desc="Ajuste a base e o expoente para ver a expansão multiplicativa e a diferença dos parênteses.",
         lab_controls=CTRL_OPS2("pot"), lab_op="pot", lab_js="lab-7ano-ops-inteiros2.js"),

    dict(livro=1, comp="Matemática", cap_num=3, cap_titulo="Operações com números inteiros (II)", id="mod-15", trilha="Módulo 15", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulo 15", titulo="Raiz quadrada de um número inteiro",
         subtitulo="Quadrados perfeitos, raiz quadrada exata em ℤ e por que não existe raiz quadrada de número negativo em ℤ.",
         cards=[
             dict(kicker="Definição", titulo="Raiz Quadrada Exata", texto="A raiz quadrada de um inteiro não negativo a é o número não negativo b cujo quadrado vale a:", formula="√a = b &nbsp;⇔&nbsp; b<sup>2</sup> = a &nbsp;(b ≥ 0)", nota="Exemplos: √49 = 7, √100 = 10, √0 = 0. O sinal fora do radical inverte o resultado: −√49 = −7."),
             dict(kicker="Restrição em ℤ", titulo="Radicando Negativo", texto="Como tanto (+b)² quanto (−b)² são sempre maiores ou iguais a zero, não existe raiz quadrada de negativo em ℤ:", formula="√(−25) ∉ ℤ &nbsp;mas&nbsp; −√25 = −5 ∈ ℤ", nota="Observe bem se o sinal de menos está DENTRO ou FORA da raiz!")
         ],
         guia_titulo="Expressão com Raízes Quadradas",
         guia_enunciado="Calcule <strong>√144 − √81 + (−√25)</strong>.",
         passos=[
             "<strong>Passo 1 — Extrair cada raiz quadrada exata:</strong><br/><span class='m-expr'>√144 = 12</span>, <span class='m-expr'>√81 = 9</span> e <span class='m-expr'>√25 = 5</span>.",
             "<strong>Passo 2 — Aplicar o sinal externo em −√25:</strong><br/><span class='m-expr'>−√25 = −5</span>.",
             "<strong>Passo 3 — Substituir na expressão:</strong><br/><span class='m-expr'>12 − 9 − 5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>3 − 5 = −2.</span>"
         ],
         lab_titulo="Construtor de Quadrados Perfeitos e Raízes", lab_desc="Visualize a raiz quadrada como o lado de um quadrado perfeito e teste radicandos negativos.",
         lab_controls=CTRL_OPS2("raiz"), lab_op="raiz", lab_js="lab-7ano-ops-inteiros2.js"),

    # Cap 4 - Expressões, múltiplos e divisores
    dict(livro=1, comp="Matemática", cap_num=4, cap_titulo="Expressões, múltiplos e divisores", id="mod-16-17", trilha="Módulos 16–17", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 16 e 17", titulo="Expressões numéricas em ℤ",
         subtitulo="Hierarquia rigorosa das operações e eliminação ordenada de parênteses ( ), colchetes [ ] e chaves { }.",
         cards=[
             dict(kicker="Ordem das Operações", titulo="Hierarquia Obrigatória", texto="Respeite sempre a prioridade operacional, da esquerda para a direita em cada nível:", formula="1º Potências e Raízes &nbsp;→&nbsp; 2º × e ÷ &nbsp;→&nbsp; 3º + e −", nota="Nunca efetue uma soma antes de uma multiplicação ou potência ligada a ela!"),
             dict(kicker="Sinais de Associação", titulo="Parênteses, Colchetes e Chaves", texto="Resolva de dentro para fora, cuidando do sinal que antecede cada bloco:", formula="1º ( … ) &nbsp;→&nbsp; 2º [ … ] &nbsp;→&nbsp; 3º { … }", nota="Sinal (−) antes de parênteses troca o sinal do resultado ao eliminar os parênteses.")
         ],
         guia_titulo="Expressão Completa com Todos os Níveis",
         guia_enunciado="Calcule <strong>−5 + [ (−3)<sup>2</sup> · 2 − √36 ÷ (−3) ]</strong>.",
         passos=[
             "<strong>Passo 1 — Potências e raízes dentro dos colchetes:</strong><br/><span class='m-expr'>(−3)<sup>2</sup> = 9</span> e <span class='m-expr'>√36 = 6</span>.",
             "<strong>Passo 2 — Multiplicação e divisão internas:</strong><br/><span class='m-expr'>9 · 2 = 18</span> e <span class='m-expr'>6 ÷ (−3) = −2</span>.",
             "<strong>Passo 3 — Finalizar os colchetes:</strong><br/><span class='m-expr'>[18 − (−2)] = 18 + 2 = 20</span>.",
             "<strong>Passo 4 — Somar com o termo externo:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>−5 + 20 = +15.</span>"
         ],
         lab_titulo="Laboratório de Decomposição e Estrutura Numérica", lab_desc="Explore fatores e divisores de números inteiros e teste sua agilidade no Modo Desafio.",
         lab_controls=CTRL_FAT, lab_js="lab-7ano-exp-mult-div.js"),

    dict(livro=1, comp="Matemática", cap_num=4, cap_titulo="Expressões, múltiplos e divisores", id="mod-18-19", trilha="Módulos 18–19", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 18 e 19", titulo="Múltiplos e divisores",
         subtitulo="Conjunto dos múltiplos M(n), conjunto dos divisores D(n) e critérios práticos de divisibilidade.",
         cards=[
             dict(kicker="Múltiplos e Divisores", titulo="Relação Direta", texto="Um número natural a é múltiplo de b quando existe k ∈ ℕ tal que a = b · k (resto zero na divisão):", formula="M(6) = {0, 6, 12, 18, …} &nbsp;•&nbsp; D(12) = {1, 2, 3, 4, 6, 12}", nota="O conjunto de múltiplos (para n ≠ 0) é infinito; o de divisores é sempre finito."),
             dict(kicker="Critérios de Divisibilidade", titulo="Atalhos Sem Armar a Conta", texto="Principais critérios usados no 7º Ano:", formula="÷2: par • ÷3: soma dos alg. ÷3 • ÷5: termina em 0 ou 5", nota="Divisível por 6: simultaneamente por 2 e por 3. Por 9: soma dos algarismos divisível por 9.")
         ],
         guia_titulo="Encontrando Todos os Divisores de 36",
         guia_enunciado="Liste todos os divisores naturais de <strong>36</strong> usando pares multiplicativos e verifique se 36 é divisível por 6 e por 9.",
         passos=[
             "<strong>Passo 1 — Montar pares cujo produto é 36:</strong><br/><span class='m-expr'>1×36, 2×18, 3×12, 4×9, 6×6</span>.",
             "<strong>Passo 2 — Organizar em ordem crescente:</strong><br/><span class='m-expr'>D(36) = {1, 2, 3, 4, 6, 9, 12, 18, 36}</span> (9 divisores).",
             "<strong>Passo 3 — Conferir critérios:</strong><br/>36 é par e 3 + 6 = 9 (múltiplo de 3 e de 9), logo é divisível por 6 e por 9.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>D(36) tem 9 elementos; 36 é divisível por 6 e por 9.</span>"
         ],
         lab_titulo="Explorador de Divisores e Fatores", lab_desc="Escolha qualquer número de 2 a 120 para visualizar todos os seus divisores naturais instantaneamente.",
         lab_controls=CTRL_FAT, lab_js="lab-7ano-exp-mult-div.js"),

    dict(livro=1, comp="Matemática", cap_num=4, cap_titulo="Expressões, múltiplos e divisores", id="mod-20", trilha="Módulo 20", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulo 20", titulo="Números primos e decomposição",
         subtitulo="Diferença entre primos e compostos, Teorema Fundamental da Aritmética e fatoração em fatores primos.",
         cards=[
             dict(kicker="Primos vs. Compostos", titulo="Os Átomos da Aritmética", texto="Um número natural maior que 1 é primo quando possui exatamente dois divisores naturais: 1 e ele mesmo:", formula="Primos: {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …}", nota="O número 1 NÃO é primo nem composto. O número 2 é o único primo par."),
             dict(kicker="Fatoração Prima", titulo="Decomposição Única", texto="Todo número composto pode ser escrito de modo único como produto de fatores primos:", formula="72 = 2 · 2 · 2 · 3 · 3 = 2<sup>3</sup> · 3<sup>2</sup>", nota="Basta dividir sucessivamente pelo menor fator primo possível até chegar ao quociente 1.")
         ],
         guia_titulo="Decomposição Completa de 90 em Fatores Primos",
         guia_enunciado="Decomponha <strong>90</strong> em fatores primos e determine quantos divisores naturais ele possui.",
         passos=[
             "<strong>Passo 1 — Dividir sucessivamente por primos:</strong><br/>90 ÷ 2 = 45 → 45 ÷ 3 = 15 → 15 ÷ 3 = 5 → 5 ÷ 5 = 1.",
             "<strong>Passo 2 — Escrever na forma fatorada:</strong><br/><span class='m-expr'>90 = 2<sup>1</sup> · 3<sup>2</sup> · 5<sup>1</sup></span>.",
             "<strong>Passo 3 — Contar a quantidade de divisores:</strong><br/>Somamos 1 a cada expoente e multiplicamos: <span class='m-expr'>(1+1)·(2+1)·(1+1) = 2·3·2 = 12</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>90 = 2 · 3² · 5 e possui 12 divisores naturais.</span>"
         ],
         lab_titulo="Fatorador Primo Interativo", lab_desc="Deslize o controle para acompanhar a coluna de decomposição prima e verificar se o número é primo ou composto.",
         lab_controls=CTRL_FAT, lab_js="lab-7ano-exp-mult-div.js"),

    # Cap 5 - MMC e MDC
    dict(livro=1, comp="Matemática", cap_num=5, cap_titulo="MMC e MDC", id="mod-21-22", trilha="Módulos 21–22", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 21 e 22", titulo="Mínimo Múltiplo Comum (MMC)",
         subtitulo="Cálculo do MMC pela decomposição simultânea em fatores primos e sincronização de eventos periódicos.",
         cards=[
             dict(kicker="Definição de MMC", titulo="O Menor Múltiplo Comum Não Nulo", texto="O MMC de dois ou mais números naturais não nulos é o menor número positivo que é múltiplo de todos eles ao mesmo tempo:", formula="MMC(12, 18) = 36", nota="Na decomposição simultânea, multiplicamos TODOS os fatores primos encontrados à direita da barra."),
             dict(kicker="Quando Usar MMC?", titulo="Ciclos e Encontros Periódicos", texto="Problemas que falam de repetição no tempo e perguntam 'quando acontecerão juntos novamente' usam MMC:", formula="a = 2<sup>2</sup>·3, b = 2·3<sup>2</sup> ⇒ MMC = 2<sup>2</sup>·3<sup>2</sup> = 36", nota="Regra da fatoração: fatores comuns e não comuns elevados aos maiores expoentes.")
         ],
         guia_titulo="Calculando MMC(15, 20, 30)",
         guia_enunciado="Determine o <strong>MMC(15, 20, 30)</strong> usando a decomposição simultânea.",
         passos=[
             "<strong>Passo 1 — Dividir por 2 enquanto houver número par:</strong><br/>(15, 20, 30) ÷ 2 → (15, 10, 15) ÷ 2 → (15, 5, 15).",
             "<strong>Passo 2 — Dividir por 3:</strong><br/>(15, 5, 15) ÷ 3 → (5, 5, 5).",
             "<strong>Passo 3 — Dividir por 5:</strong><br/>(5, 5, 5) ÷ 5 → (1, 1, 1).",
             "<strong>Passo 4 — Multiplicar todos os fatores:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>MMC(15, 20, 30) = 2² · 3 · 5 = 60.</span>"
         ],
         lab_titulo="Laboratório de Decomposição Simultânea (MMC e MDC)", lab_desc="Ajuste A e B para acompanhar a decomposição simultânea e comparar MMC e MDC lado a lado.",
         lab_controls=CTRL_MM, lab_js="lab-7ano-mmc-mdc.js"),

    dict(livro=1, comp="Matemática", cap_num=5, cap_titulo="MMC e MDC", id="mod-23-24", trilha="Módulos 23–24", aulas="2 aulas de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 23 e 24", titulo="Máximo Divisor Comum (MDC)",
         subtitulo="Cálculo do MDC pelos fatores comuns simultâneos, números primos entre si e relação MMC · MDC = a · b.",
         cards=[
             dict(kicker="Definição de MDC", titulo="O Maior Divisor Comum", texto="O MDC de dois ou mais números naturais é o maior número que divide exatamente todos eles ao mesmo tempo:", formula="MDC(24, 36) = 12", nota="Na decomposição simultânea, multiplicamos APENAS os fatores primos que dividiram todos os números naquela linha (marcados com ★)."),
             dict(kicker="Relação Fundamental", titulo="Primos Entre Si e Produto", texto="Quando MDC(a, b) = 1, dizemos que a e b são primos entre si. Para quaisquer naturais a e b:", formula="MMC(a, b) · MDC(a, b) = a · b", nota="Excelente ferramenta de conferência rápida nas provas!")
         ],
         guia_titulo="Calculando MDC(42, 70) e Conferindo",
         guia_enunciado="Calcule o <strong>MDC(42, 70)</strong> e use a relação fundamental para confirmar o <strong>MMC(42, 70)</strong>.",
         passos=[
             "<strong>Passo 1 — Fatorar ambos:</strong><br/><span class='m-expr'>42 = 2 · 3 · 7</span> e <span class='m-expr'>70 = 2 · 5 · 7</span>.",
             "<strong>Passo 2 — Selecionar os fatores comuns com menores expoentes:</strong><br/>Os fatores comuns são <strong>2</strong> e <strong>7</strong>.",
             "<strong>Passo 3 — Multiplicar os fatores comuns:</strong><br/><span class='m-expr'>MDC(42, 70) = 2 · 7 = 14</span>.",
             "<strong>Passo 4 — Conferir o MMC:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>MMC = (42 · 70) ÷ 14 = 210.</span>"
         ],
         lab_titulo="Calculadora Visual de MDC e Fatores Comuns", lab_desc="Observe os fatores destacados em verde (★) que dividem A e B simultaneamente.",
         lab_controls=CTRL_MM, lab_js="lab-7ano-mmc-mdc.js"),

    dict(livro=1, comp="Matemática", cap_num=5, cap_titulo="MMC e MDC", id="mod-25", trilha="Módulo 25", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulo 25", titulo="Situações-problema com MMC e MDC",
         subtitulo="Como diferenciar rapidamente problemas de encontros periódicos (MMC) e de repartição em grupos máximos iguais (MDC).",
         cards=[
             dict(kicker="Diagnóstico: MMC", titulo="Ideia de Encontro / Ciclo", texto="Palavras-chave: <em>'juntos novamente'</em>, <em>'de tanto em tanto tempo'</em>, <em>'menor quantidade que pode ser agrupada sem sobra'</em>:", formula="Ciclos de 12 min e 18 min ⇒ MMC = 36 min", nota="O resultado do MMC é sempre maior ou igual ao maior dos números dados."),
             dict(kicker="Diagnóstico: MDC", titulo="Ideia de Divisão / Corte Máximo", texto="Palavras-chave: <em>'maior tamanho possível'</em>, <em>'dividir em partes iguais sem sobra'</em>, <em>'maior número de kits idênticos'</em>:", formula="Cortar fitas de 24 cm e 36 cm ⇒ MDC = 12 cm", nota="O resultado do MDC é sempre menor ou igual ao menor dos números dados.")
         ],
         guia_titulo="Montagem de Kits Escolares Sem Sobra",
         guia_enunciado="Uma escola tem <strong>48 cadernos</strong> e <strong>60 canetas</strong> para montar o maior número possível de kits idênticos, sem sobrar nenhum item. Quantos kits serão feitos e o que vai em cada kit?",
         passos=[
             "<strong>Passo 1 — Identificar a ferramenta:</strong><br/>Queremos dividir em grupos iguais na maior quantidade possível ⇒ <strong>MDC(48, 60)</strong>.",
             "<strong>Passo 2 — Calcular o MDC:</strong><br/><span class='m-expr'>48 = 2<sup>4</sup>·3</span> e <span class='m-expr'>60 = 2<sup>2</sup>·3·5</span> ⇒ <span class='m-expr'>MDC = 2<sup>2</sup>·3 = 12</span>.",
             "<strong>Passo 3 — Descobrir o conteúdo de cada kit:</strong><br/>Cadernos: <span class='m-expr'>48 ÷ 12 = 4</span>; Canetas: <span class='m-expr'>60 ÷ 12 = 5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>12 kits idênticos, cada um com 4 cadernos e 5 canetas.</span>"
         ],
         lab_titulo="Simulador de Problemas de MMC e MDC", lab_desc="Teste pares de medidas ou ciclos e pratique a identificação no Modo Desafio.",
         lab_controls=CTRL_MM, lab_js="lab-7ano-mmc-mdc.js"),

    # Geometria Cap 1 - Simetria e movimento (Mód. 1–5)
    dict(livro=1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", id="geo-mod-01", trilha="Geo Módulo 1", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulo 1", titulo="Eixos de simetria",
         subtitulo="Reconhecimento de figuras simétricas, traçado de eixos de simetria axial e simetria em polígonos regulares.",
         cards=[
             dict(kicker="Simetria Axial", titulo="O Espelho da Figura", texto="Uma reta é eixo de simetria de uma figura quando, ao dobrá-la sobre essa reta, as duas metades coincidem exatamente:", formula="d(P, eixo) = d(P', eixo) &nbsp;e&nbsp; PP' ⊥ eixo", nota="Todo ponto P e sua imagem P' ficam à mesma distância do eixo, na perpendicular."),
             dict(kicker="Polígonos Regulares", titulo="Quantos Eixos Existem?", texto="Em polígonos regulares de n lados, o número de eixos de simetria é igual a n:", formula="Triângulo equilátero: 3 • Quadrado: 4 • Hexágono regular: 6", nota="Já um retângulo não quadrado tem apenas 2 eixos (as diagonais NÃO são eixos de simetria!).")
         ],
         guia_titulo="Analisando Eixos de Simetria",
         guia_enunciado="Quantos eixos de simetria possui um <strong>retângulo de 8 cm × 4 cm</strong> e quantos possui um <strong>quadrado de 8 cm × 8 cm</strong>?",
         passos=[
             "<strong>Passo 1 — Testar as retas médias do retângulo:</strong><br/>As duas retas que ligam os pontos médios dos lados opostos dividem o retângulo em partes idênticas (2 eixos).",
             "<strong>Passo 2 — Testar as diagonais do retângulo:</strong><br/>Ao dobrar na diagonal, os vértices não coincidem porque 8 cm ≠ 4 cm (não são eixos).",
             "<strong>Passo 3 — Testar o quadrado:</strong><br/>Como os 4 lados são iguais, tanto as 2 retas médias quanto as 2 diagonais funcionam (4 eixos).",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Retângulo: 2 eixos • Quadrado: 4 eixos.</span>"
         ],
         lab_titulo="Mesa Cartesiana de Simetrias", lab_desc="Alterne entre reflexão nos eixos x e y e observe a igualdade das distâncias ao eixo.",
         lab_controls=CTRL_SIM1("eixoy"), lab_op="eixoy", lab_js="lab-7ano-geo-simetria1.js"),

    dict(livro=1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", id="geo-mod-02", trilha="Geo Módulo 2", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulo 2", titulo="Plano cartesiano e simetria na origem",
         subtitulo="Localização de pares ordenados (x, y) nos quatro quadrantes e obtenção de figuras simétricas em relação à origem O(0, 0).",
         cards=[
             dict(kicker="Plano Cartesiano", titulo="Os Quatro Quadrantes", texto="Dois eixos perpendiculares (abscissas x e ordenadas y) dividem o plano em 4 quadrantes:", formula="Q1(+,+) • Q2(−,+) • Q3(−,−) • Q4(+,−)", nota="Na escrita P(x, y), o primeiro número é sempre horizontal (x) e o segundo é vertical (y)."),
             dict(kicker="Simetria Central", titulo="Simetria em Relação à Origem", texto="Para obter o simétrico de qualquer ponto (x, y) em relação à origem (0, 0), trocamos os sinais das duas coordenadas:", formula="P(x, y) &nbsp;→&nbsp; P'(−x, −y)", nota="Geometricamente, a origem (0, 0) é o ponto médio do segmento PP' (equivalente a girar 180°).")
         ],
         guia_titulo="Simétrico de um Triângulo na Origem",
         guia_enunciado="Um triângulo tem vértices <strong>A(1, 2), B(4, 1) e C(2, 4)</strong>. Determine os vértices do triângulo simétrico em relação à origem (0, 0).",
         passos=[
             "<strong>Passo 1 — Aplicar a regra (x, y) → (−x, −y) em A:</strong><br/><span class='m-expr'>A(1, 2) → A'(−1, −2)</span>.",
             "<strong>Passo 2 — Aplicar em B:</strong><br/><span class='m-expr'>B(4, 1) → B'(−4, −1)</span>.",
             "<strong>Passo 3 — Aplicar em C:</strong><br/><span class='m-expr'>C(2, 4) → C'(−2, −4)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>O novo triângulo fica no 3º quadrante: A'(−1,−2), B'(−4,−1) e C'(−2,−4).</span>"
         ],
         lab_titulo="Plano Cartesiano • Simetria na Origem", lab_desc="Observe o polígono azul no 1º quadrante e sua imagem verde refletida na origem (0, 0).",
         lab_controls=CTRL_SIM1("origem"), lab_op="origem", lab_js="lab-7ano-geo-simetria1.js"),

    dict(livro=1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", id="geo-mod-03", trilha="Geo Módulo 3", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulo 3", titulo="Simetria em relação aos eixos",
         subtitulo="Reflexão de pontos e polígonos em relação ao eixo das abscissas (Ox) e ao eixo das ordenadas (Oy).",
         cards=[
             dict(kicker="Reflexão no Eixo x", titulo="Espelho Horizontal (Ox)", texto="Ao refletir um ponto em relação ao eixo x, a abscissa x permanece igual e a ordenada y troca de sinal:", formula="P(x, y) &nbsp;→&nbsp; P'(x, −y)", nota="Um polígono do 1º quadrante vai para o 4º quadrante."),
             dict(kicker="Reflexão no Eixo y", titulo="Espelho Vertical (Oy)", texto="Ao refletir um ponto em relação ao eixo y, a abscissa x troca de sinal e a ordenada y permanece igual:", formula="P(x, y) &nbsp;→&nbsp; P'(−x, y)", nota="Um polígono do 1º quadrante vai para o 2º quadrante.")
         ],
         guia_titulo="Refletindo um Ponto nos Dois Eixos",
         guia_enunciado="Dado o ponto <strong>M(−3, 5)</strong>, encontre seu simétrico <strong>M<sub>x</sub></strong> em relação ao eixo x e <strong>M<sub>y</sub></strong> em relação ao eixo y.",
         passos=[
             "<strong>Passo 1 — Reflexão no eixo x (mantém x, troca y):</strong><br/><span class='m-expr'>M(−3, 5) → M<sub>x</sub>(−3, −5)</span> (3º quadrante).",
             "<strong>Passo 2 — Reflexão no eixo y (troca x, mantém y):</strong><br/><span class='m-expr'>M(−3, 5) → M<sub>y</sub>(3, 5)</span> (1º quadrante).",
             "<strong>Passo 3 — Conferir distâncias:</strong><br/>M e M<sub>x</sub> estão ambos a 5 unidades do eixo x; M e M<sub>y</sub> a 3 unidades do eixo y.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>M<sub>x</sub>(−3, −5) e M<sub>y</sub>(3, 5).</span>"
         ],
         lab_titulo="Reflexão Interativa nos Eixos Ox e Oy", lab_desc="Alterne entre Eixo x e Eixo y para comparar a mudança exata de sinais nas coordenadas.",
         lab_controls=CTRL_SIM1("eixox"), lab_op="eixox", lab_js="lab-7ano-geo-simetria1.js"),

    dict(livro=1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", id="geo-mod-04", trilha="Geo Módulo 4", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulo 4", titulo="Ampliação e redução no plano",
         subtitulo="Multiplicação das coordenadas dos vértices por um fator k e efeito sobre lados, perímetro e área.",
         cards=[
             dict(kicker="Homotetia na Origem", titulo="Multiplicação das Coordenadas por k", texto="Multiplicando cada coordenada (x, y) por um fator positivo k:", formula="(x, y) &nbsp;→&nbsp; (k·x, k·y)", nota="Se k > 1 ocorre ampliação; se 0 < k < 1 ocorre redução; os ângulos internos nunca mudam!"),
             dict(kicker="Perímetro vs. Área", titulo="Proporcionalidade Linear e Quadrática", texto="Se os lados são multiplicados por k, o perímetro multiplica por k, mas a área multiplica por k²:", formula="P' = k · P &nbsp;•&nbsp; A' = k<sup>2</sup> · A", nota="Exemplo: dobrando os lados (k = 2), o perímetro dobra e a área quadruplica (2² = 4).")
         ],
         guia_titulo="Ampliando um Polígono por k = 2",
         guia_enunciado="Um triângulo retângulo tem vértices <strong>(0, 0), (3, 0) e (0, 2)</strong>. Multiplique suas coordenadas por <strong>k = 2</strong> e compare a área original com a nova área.",
         passos=[
             "<strong>Passo 1 — Calcular os novos vértices:</strong><br/><span class='m-expr'>(0, 0), (6, 0) e (0, 4)</span>.",
             "<strong>Passo 2 — Área original:</strong><br/><span class='m-expr'>A = (3 · 2) ÷ 2 = 3 u²</span>.",
             "<strong>Passo 3 — Nova área:</strong><br/><span class='m-expr'>A' = (6 · 4) ÷ 2 = 12 u²</span>.",
             "<strong>Passo 4 — Conferir a razão k²:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>12 ÷ 3 = 4 = 2² (a área quadruplicou!).</span>"
         ],
         lab_titulo="Simulador de Ampliação e Redução (Escala k)", lab_desc="Deslize o fator k de 0,5 até 2,5 para ver o triângulo reduzir ou ampliar preservando a forma.",
         lab_controls=CTRL_SIM1("escala"), lab_op="escala", lab_js="lab-7ano-geo-simetria1.js"),

    dict(livro=1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", id="geo-mod-05", trilha="Geo Módulo 5", aulas="1 aula de 45 min",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulo 5", titulo="Combinação de simetrias",
         subtitulo="Composição de reflexões sucessivas e combinação de simetria com ampliação/redução por fatores negativos.",
         cards=[
             dict(kicker="Composição de Reflexões", titulo="Eixo x + Eixo y = Origem", texto="Refletir uma figura no eixo x e em seguida no eixo y produz exatamente a simetria em relação à origem:", formula="(x, y) → (x, −y) → (−x, −y)", nota="A ordem não altera o resultado: refletir primeiro em y e depois em x leva ao mesmo ponto (−x, −y)."),
             dict(kicker="Fator Negativo", titulo="Multiplicação por k < 0", texto="Multiplicar (x, y) por k = −2 combina duas transformações ao mesmo tempo:", formula="(x, y) → (−2x, −2y) = Simetria na Origem + Ampliação (2×)", nota="O sinal negativo espelha na origem; o módulo |k| amplia ou reduz a figura.")
         ],
         guia_titulo="Combinando Reflexão e Ampliação",
         guia_enunciado="O ponto <strong>P(2, −1)</strong> sofre primeiro uma <strong>reflexão no eixo y</strong> e depois tem suas coordenadas <strong>multiplicadas por 3</strong>. Qual é o ponto final?",
         passos=[
             "<strong>Passo 1 — Aplicar reflexão no eixo y:</strong><br/>Troca o sinal de x: <span class='m-expr'>P(2, −1) → P<sub>1</sub>(−2, −1)</span>.",
             "<strong>Passo 2 — Aplicar ampliação por k = 3:</strong><br/>Multiplica ambas as coordenadas por 3: <span class='m-expr'>(3·(−2), 3·(−1))</span>.",
             "<strong>Passo 3 — Efetuar os produtos:</strong><br/><span class='m-expr'>P<sub>2</sub>(−6, −3)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Ponto final: P₂(−6, −3), no 3º quadrante.</span>"
         ],
         lab_titulo="Laboratório de Transformações Combinadas", lab_desc="Compare reflexões nos eixos, simetria na origem e escala k no mesmo plano cartesiano.",
         lab_controls=CTRL_SIM1("origem"), lab_op="origem", lab_js="lab-7ano-geo-simetria1.js"),
]

REVISOES_L1 = [
    dict(livro=1, eixo=EIXO1, comp="Matemática", cap_num=1, cap_titulo="Números inteiros", rev_id="revisao-cap-01",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 1 a 5",
         roteiros=[
             "Explique com exemplos cotidianos (temperatura, altitude, saldo) quando usamos números negativos e positivos.",
             "Qual é a diferença entre o oposto de −12 e o valor absoluto |−12|?",
             "Justifique usando a reta numérica por que −3 > −11 e qual é o antecessor de −15."
         ]),
    dict(livro=1, eixo=EIXO1, comp="Matemática", cap_num=2, cap_titulo="Operações com números inteiros (I)", rev_id="revisao-cap-02",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 6 a 10",
         roteiros=[
             "Compare a regra de sinais da adição/subtração com a regra de sinais da multiplicação.",
             "Mostre passo a passo por que (+8) − (−5) resulta em +13.",
             "Em um produto com 5 fatores negativos e 2 positivos, qual será o sinal final? Explique."
         ]),
    dict(livro=1, eixo=EIXO1, comp="Matemática", cap_num=3, cap_titulo="Operações com números inteiros (II)", rev_id="revisao-cap-03",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 11 a 15",
         roteiros=[
             "Explique com exemplos a diferença entre (−4)² e −4².",
             "Por que √(−36) não existe em ℤ, mas −√36 existe e vale −6?",
             "Revise as propriedades de potências de mesma base na multiplicação e na divisão."
         ]),
    dict(livro=1, eixo=EIXO1, comp="Matemática", cap_num=4, cap_titulo="Expressões, múltiplos e divisores", rev_id="revisao-cap-04",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 16 a 20",
         roteiros=[
             "Liste a ordem obrigatória de resolução em expressões numéricas com parênteses, colchetes e chaves.",
             "Explique por que 1 não é número primo e por que 2 é o único primo par.",
             "Decomponha 84 em fatores primos e liste todos os seus divisores."
         ]),
    dict(livro=1, eixo=EIXO1, comp="Matemática", cap_num=5, cap_titulo="MMC e MDC", rev_id="revisao-cap-05",
         ref=f"Livro 1 • {EIXO1} • Matemática • Módulos 21 a 25",
         roteiros=[
             "Como diferenciar um problema de MMC (encontros periódicos) de um problema de MDC (partilhas máximas)?",
             "Calcule MMC(18, 24) e MDC(18, 24) e confira usando MMC · MDC = 18 · 24.",
             "Dê um exemplo de dois números compostos que sejam primos entre si."
         ]),
    dict(livro=1, eixo=EIXO1, comp="Geometria", cap_num=1, cap_titulo="Simetria e movimento", rev_id="revisao-geo-cap-01",
         ref=f"Livro 1 • {EIXO1} • Geometria • Módulos 1 a 5",
         roteiros=[
             "Escreva as regras de coordenadas para reflexão no eixo x, reflexão no eixo y e simetria na origem.",
             "O que acontece com o perímetro e com a área de um polígono quando multiplicamos suas coordenadas por k = 2?",
             "Explique por que refletir no eixo x e depois no eixo y equivale à simetria em relação à origem."
         ],
         jogo=dict(
             fase=1, local="Parque do Zero Absoluto",
             desc="A primeira Fenda de Distorção congelou o Parque da Cidade! Junte-se à turma de <strong>Sinal Fantasma</strong> e enfrente o <strong>Barão do Zero Absoluto</strong> usando simetrias no plano cartesiano (Enigma Visual) e números inteiros, potências, MMC e MDC (Duelo Tático).",
             legenda="Feche a Fenda 1, desbloqueie o <em>Espelho Cartesiano</em> e descubra a primeira pista da Liga dos Trapaceiros."
         )),
]

if __name__ == "__main__":
    out_dir = ROOT / "7ano" / "livro-1"
    out_dir.mkdir(parents=True, exist_ok=True)
    for a in AULAS_L1:
        (out_dir / f"{a['id']}.html").write_text(render_aula(a), encoding="utf-8")
    for r in REVISOES_L1:
        (out_dir / f"{r['rev_id']}.html").write_text(render_revisao(r), encoding="utf-8")
    print(f"Livro 1 gerado com sucesso: {len(AULAS_L1)} aulas + {len(REVISOES_L1)} revisões em {out_dir}")
