-- =========================================================================
-- CMAT — Schema Opcional PostgreSQL / Supabase (Evolução Fase 2 — Khan)
-- -------------------------------------------------------------------------
-- Este arquivo NÃO altera a produção atual (Google Apps Script + Sheets).
-- Use apenas quando desejar migrar o adaptador CMAT_BACKEND (cmat-perfil.js)
-- para eliminar o limite de 48 KB/célula e o LockService global em laboratórios
-- com 35+ alunos simultâneos.
--
-- Privacidade (LGPD): NENHUM nome real, e-mail ou RA entra neste banco.
-- O De-Para (Chave ↔ Nome Real) continua 100% separado na planilha privada.
-- =========================================================================

create table if not exists public.passaportes (
  chave text primary key check (chave ~ '^CMAT-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  codinome text not null,
  turma text not null,
  skin text not null default 'astro',
  cor text not null default '#22d3ee',
  papel text not null default 'aluno' check (papel in ('aluno', 'professor')),
  status text not null default 'emitida' check (status in ('emitida', 'ativa', 'bloqueada')),
  extras jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);

create index if not exists idx_passaportes_turma on public.passaportes (turma);
create index if not exists idx_passaportes_papel on public.passaportes (papel);

-- Resumo compacto por (aluno, atividade) — equivalente ao progresso v2
create table if not exists public.progresso_atividade (
  chave text not null references public.passaportes(chave) on delete cascade,
  atividade_id text not null,
  habilidade_id text,
  estrelas smallint not null default 0 check (estrelas between 0 and 3),
  melhor_pts integer not null default 0,
  melhor_acertos smallint not null default 0,
  total smallint not null default 8,
  tentativas integer not null default 1,
  acertos_primeira smallint,
  acertos_ultima smallint,
  n1 smallint[2],
  n2 smallint[2],
  n3 smallint[2],
  ts_primeira timestamptz not null default now(),
  ts_ultima timestamptz not null default now(),
  primary key (chave, atividade_id)
);

create index if not exists idx_prog_habilidade on public.progresso_atividade (habilidade_id);
create index if not exists idx_prog_ultima on public.progresso_atividade (ts_ultima desc);

-- Log append-only de tentativas (motor Khan / retenção temporal sem teto de 48 KB!)
create table if not exists public.tentativas_log (
  id bigserial primary key,
  chave text not null references public.passaportes(chave) on delete cascade,
  atividade_id text not null,
  habilidade_id text,
  acertos smallint not null,
  total smallint not null,
  pontos integer not null default 0,
  n1 smallint[2],
  n2 smallint[2],
  n3 smallint[2],
  modo text not null default 'valendo' check (modo in ('valendo', 'treino_livre', 'revisao_erros')),
  criado_em timestamptz not null default now()
);

create index if not exists idx_log_chave_data on public.tentativas_log (chave, criado_em desc);
create index if not exists idx_log_habilidade on public.tentativas_log (habilidade_id, criado_em desc);

-- Visão pública agregada (ranking da série, excluindo professor e bloqueados)
create or replace view public.ranking_publico as
select
  p.codinome,
  p.turma,
  p.skin,
  p.cor,
  coalesce(sum(pa.estrelas), 0)::int as estrelas,
  coalesce(sum(pa.melhor_pts), 0)::int as pontos,
  count(pa.atividade_id) filter (where pa.total >= 8 and pa.melhor_acertos >= pa.total)::int as perfeitos,
  count(pa.atividade_id)::int as atividades
from public.passaportes p
left join public.progresso_atividade pa on pa.chave = p.chave
where p.papel = 'aluno' and p.status <> 'bloqueada'
group by p.chave, p.codinome, p.turma, p.skin, p.cor;
