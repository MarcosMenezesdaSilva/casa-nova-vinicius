-- Lista de presentes da casa nova do Vini e da Isadora
-- Cole tudo no SQL Editor do Supabase e clique em Run.
-- ANTES de rodar: troque os dois e-mails na seção "Quem pode entrar no portal".

-- 1. Quem escolheu o quê (um item por linha)
create table if not exists public.escolhas (
  item_id   text primary key check (item_id ~ '^[a-z0-9-]{1,40}$'),
  nome      text not null check (char_length(btrim(nome)) between 1 and 60),
  token     uuid,                -- só o navegador de quem escolheu tem, pra poder desistir
  origem    text not null default 'site' check (origem in ('site', 'admin')),
  criado_em timestamptz not null default now()
);
alter table public.escolhas enable row level security;
-- só quem está logado (o portal) mexe na tabela direto; as regras abaixo limitam aos admins
grant select, insert, update, delete on public.escolhas to authenticated;

-- 2. Quem pode entrar no portal (e-mails do Vini e da Isadora)
create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;

insert into public.admins (email) values
  ('EMAIL_DO_VINI@exemplo.com'),
  ('EMAIL_DA_ISADORA@exemplo.com')
on conflict do nothing;

create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 3. No portal, o Vini e a Isadora veem os nomes e podem marcar, trocar e liberar
drop policy if exists "admin le" on public.escolhas;
drop policy if exists "admin cria" on public.escolhas;
drop policy if exists "admin edita" on public.escolhas;
drop policy if exists "admin apaga" on public.escolhas;
create policy "admin le"    on public.escolhas for select to authenticated using (public.eh_admin());
create policy "admin cria"  on public.escolhas for insert to authenticated with check (public.eh_admin());
create policy "admin edita" on public.escolhas for update to authenticated using (public.eh_admin()) with check (public.eh_admin());
create policy "admin apaga" on public.escolhas for delete to authenticated using (public.eh_admin());

-- 4. O site público só fica sabendo QUAIS itens têm dono, nunca os nomes
create or replace function public.itens_escolhidos() returns setof text
language sql stable security definer set search_path = public as $$
  select item_id from escolhas;
$$;

-- 5. Escolher um ou mais itens (um cômodo inteiro). Ou grava todos, ou nenhum:
--    se algum já tiver dono, devolve quais e não grava nada.
create or replace function public.escolher(p_itens text[], p_nome text, p_token uuid)
returns text[]
language plpgsql security definer set search_path = public as $$
declare ja text[];
begin
  if p_nome is null or char_length(btrim(p_nome)) = 0 then raise exception 'nome_vazio'; end if;
  if p_itens is null or cardinality(p_itens) = 0 or cardinality(p_itens) > 20 then raise exception 'itens_invalidos'; end if;
  perform pg_advisory_xact_lock(4242);   -- uma escolha por vez: dois cliques juntos não pegam o mesmo item
  select array_agg(item_id) into ja from escolhas where item_id = any(p_itens);
  if ja is not null then return ja; end if;
  insert into escolhas (item_id, nome, token)
    select distinct unnest(p_itens), left(btrim(p_nome), 60), p_token;
  return '{}';
end $$;

-- 6. Desistir: só funciona no mesmo navegador que escolheu (mesmo token)
create or replace function public.desistir(p_itens text[], p_token uuid) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if p_token is null then return 0; end if;
  delete from escolhas where item_id = any(p_itens) and token = p_token and origem = 'site';
  get diagnostics n = row_count;
  return n;
end $$;

revoke execute on function public.itens_escolhidos() from public;
revoke execute on function public.escolher(text[], text, uuid) from public;
revoke execute on function public.desistir(text[], uuid) from public;
revoke execute on function public.eh_admin() from public;
grant execute on function public.itens_escolhidos() to anon, authenticated;
grant execute on function public.escolher(text[], text, uuid) to anon, authenticated;
grant execute on function public.desistir(text[], uuid) to anon, authenticated;
grant execute on function public.eh_admin() to authenticated;
