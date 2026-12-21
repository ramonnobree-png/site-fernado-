-- Área administrativa do Portal de Humanidades. Tabelas com prefixo portal_, isoladas de outros apps.
create table if not exists public.portal_admins (
  email text primary key check (email = lower(email)),
  papel text not null check (papel in ('owner','editor','revisor')),
  criado_em timestamptz not null default now()
);
create table if not exists public.portal_conteudos (
  id text primary key,                         -- ex.: top:fil1:3, atv:er6
  tipo text not null check (tipo in ('topico','atividades')),
  dados jsonb not null,
  status text not null default 'rascunho' check (status in ('rascunho','revisao','aprovado','publicado','arquivado')),
  atualizado_por text,
  atualizado_em timestamptz not null default now()
);
create table if not exists public.portal_questoes (
  id uuid primary key default gen_random_uuid(),
  enunciado text not null check (length(enunciado) between 10 and 8000),
  alternativas jsonb not null default '[]'::jsonb,
  gabarito text,
  explicacao text,
  componente text not null check (componente in ('Filosofia','Sociologia','Ensino Religioso','Interdisciplinar')),
  exame text, ano int check (ano between 1990 and 2100),
  dificuldade text check (dificuldade in ('Introdutória','Intermediária','Avançada')),
  habilidade text, fonte text, licenca text,
  status text not null default 'rascunho' check (status in ('rascunho','revisao','aprovado','publicado','arquivado')),
  atualizado_por text,
  atualizado_em timestamptz not null default now()
);
create table if not exists public.portal_historico (
  id bigint generated always as identity primary key,
  tabela text not null, registro text not null, acao text not null,
  status text, dados jsonb, autor text, criado_em timestamptz not null default now()
);
create index if not exists portal_historico_registro_idx on public.portal_historico (registro, criado_em desc);

-- Papel do usuário logado (pelo e-mail confirmado no token). Ninguém se torna admin editando o próprio perfil.
create or replace function public.portal_papel() returns text
language sql stable security definer set search_path = public as $$
  select papel from public.portal_admins where email = lower(coalesce(auth.jwt() ->> 'email', ''))
$$;
revoke all on function public.portal_papel() from public;
grant execute on function public.portal_papel() to anon, authenticated;

-- Carimba autor/data e impede que editor publique ou aprove.
create or replace function public.portal_antes_gravar() returns trigger
language plpgsql security definer set search_path = public as $$
declare p text := public.portal_papel();
begin
  if p is null then raise exception 'sem permissão'; end if;
  if p = 'editor' and new.status in ('aprovado','publicado') and (tg_op = 'INSERT' or new.status is distinct from old.status) then
    raise exception 'editor não pode aprovar ou publicar';
  end if;
  new.atualizado_por := lower(auth.jwt() ->> 'email');
  new.atualizado_em := now();
  return new;
end $$;

-- Log de auditoria de toda alteração.
create or replace function public.portal_auditar() returns trigger
language plpgsql security definer set search_path = public as $$
declare r jsonb := to_jsonb(coalesce(new, old));
begin
  insert into public.portal_historico (tabela, registro, acao, status, dados, autor)
  values (tg_table_name, coalesce(r ->> 'id', r ->> 'email'), tg_op, r ->> 'status', r, lower(auth.jwt() ->> 'email'));
  return coalesce(new, old);
end $$;

drop trigger if exists portal_conteudos_bi on public.portal_conteudos;
create trigger portal_conteudos_bi before insert or update on public.portal_conteudos for each row execute function public.portal_antes_gravar();
drop trigger if exists portal_questoes_bi on public.portal_questoes;
create trigger portal_questoes_bi before insert or update on public.portal_questoes for each row execute function public.portal_antes_gravar();
drop trigger if exists portal_conteudos_au on public.portal_conteudos;
create trigger portal_conteudos_au after insert or update or delete on public.portal_conteudos for each row execute function public.portal_auditar();
drop trigger if exists portal_questoes_au on public.portal_questoes;
create trigger portal_questoes_au after insert or update or delete on public.portal_questoes for each row execute function public.portal_auditar();
drop trigger if exists portal_admins_au on public.portal_admins;
create trigger portal_admins_au after insert or update or delete on public.portal_admins for each row execute function public.portal_auditar();

alter table public.portal_admins enable row level security;
alter table public.portal_conteudos enable row level security;
alter table public.portal_questoes enable row level security;
alter table public.portal_historico enable row level security;

-- admins: cada um vê a própria linha; o owner gerencia todos.
create policy portal_admins_sel on public.portal_admins for select to authenticated
  using (email = lower(auth.jwt() ->> 'email') or public.portal_papel() = 'owner');
create policy portal_admins_ins on public.portal_admins for insert to authenticated with check (public.portal_papel() = 'owner');
create policy portal_admins_upd on public.portal_admins for update to authenticated using (public.portal_papel() = 'owner') with check (public.portal_papel() = 'owner');
create policy portal_admins_del on public.portal_admins for delete to authenticated using (public.portal_papel() = 'owner' and email <> lower(auth.jwt() ->> 'email'));

-- conteúdos e questões: público lê só o publicado; equipe lê tudo e grava; só owner apaga.
create policy portal_conteudos_pub on public.portal_conteudos for select to anon, authenticated using (status = 'publicado' or public.portal_papel() is not null);
create policy portal_conteudos_ins on public.portal_conteudos for insert to authenticated with check (public.portal_papel() is not null);
create policy portal_conteudos_upd on public.portal_conteudos for update to authenticated using (public.portal_papel() is not null) with check (public.portal_papel() is not null);
create policy portal_conteudos_del on public.portal_conteudos for delete to authenticated using (public.portal_papel() = 'owner');
create policy portal_questoes_pub on public.portal_questoes for select to anon, authenticated using (status = 'publicado' or public.portal_papel() is not null);
create policy portal_questoes_ins on public.portal_questoes for insert to authenticated with check (public.portal_papel() is not null);
create policy portal_questoes_upd on public.portal_questoes for update to authenticated using (public.portal_papel() is not null) with check (public.portal_papel() is not null);
create policy portal_questoes_del on public.portal_questoes for delete to authenticated using (public.portal_papel() = 'owner');

-- histórico: só leitura para a equipe; escrita apenas pelo gatilho.
create policy portal_historico_sel on public.portal_historico for select to authenticated using (public.portal_papel() is not null);

revoke all on public.portal_historico from anon;
grant select on public.portal_conteudos, public.portal_questoes to anon;
grant select, insert, update, delete on public.portal_conteudos, public.portal_questoes, public.portal_admins to authenticated;
grant select on public.portal_historico to authenticated;
