-- Itens da lista no banco, pra o Vini e a Isadora adicionarem, editarem e removerem pelo portal.
-- Cole tudo no SQL Editor do Supabase e clique em Run. Pode rodar mais de uma vez.

create table if not exists public.itens (
  id        text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  room      text not null check (room in ('cozinha', 'sala', 'quartos', 'banheiro')),
  ordem     integer not null default 0,
  icon      text not null default 'i-presente',
  name      text not null check (char_length(btrim(name)) between 1 and 80),
  sub       text,
  idea      boolean not null default false,
  min       integer not null default 0,
  max       integer not null default 0,
  tip       text,
  picks     jsonb not null default '[]'::jsonb,
  criado_em timestamptz not null default now()
);
alter table public.itens enable row level security;

-- Todo mundo lê a lista; só os admins mexem
grant select on public.itens to anon, authenticated;
grant insert, update, delete on public.itens to authenticated;

drop policy if exists "todos leem itens" on public.itens;
drop policy if exists "admin cria item" on public.itens;
drop policy if exists "admin edita item" on public.itens;
drop policy if exists "admin apaga item" on public.itens;
create policy "todos leem itens" on public.itens for select to anon, authenticated using (true);
create policy "admin cria item"  on public.itens for insert to authenticated with check (public.eh_admin());
create policy "admin edita item" on public.itens for update to authenticated using (public.eh_admin()) with check (public.eh_admin());
create policy "admin apaga item" on public.itens for delete to authenticated using (public.eh_admin());
