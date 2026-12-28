-- Murmel: database setup. Paste into the Supabase SQL Editor and run once.
-- Running it again is safe and keeps all data.

create sequence if not exists public.sync_seq;

-- Everything that happened: answers, finished lessons, and progress from before the account existed.
create table if not exists public.events (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id uuid not null,
  seq bigint not null,
  device uuid not null,
  kind text not null check (kind in ('review', 'done', 'base')),
  at timestamptz not null,
  day date not null,
  card text check (length(card) <= 200),
  topic text check (length(topic) <= 200),
  grade smallint check (grade between 1 and 4),
  fresh boolean,
  data jsonb check (length(data::text) < 5000000),
  primary key (user_id, id)
);
create index if not exists events_by_seq on public.events (user_id, seq);

-- Things that change: settings and own decks. The newest version wins.
create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (length(id) <= 100),
  seq bigint not null,
  updated_at timestamptz not null,
  deleted boolean not null default false,
  data jsonb check (length(data::text) < 20000000),
  primary key (user_id, id)
);
create index if not exists docs_by_seq on public.docs (user_id, seq);

-- Numbers changes in the order they become visible, so a device never skips one.
create or replace function public.number_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 0));
  new.seq := pg_catalog.nextval('public.sync_seq');
  return new;
end $$;

create or replace function public.keep_newest() returns trigger
language plpgsql set search_path = '' as $$
begin
  -- A device whose clock runs ahead must not block later changes.
  new.updated_at := least(new.updated_at, pg_catalog.now() + interval '5 minutes');
  if tg_op = 'UPDATE' and new.updated_at < old.updated_at then return null; end if;
  return new;
end $$;

create or replace trigger events_number before insert on public.events
  for each row execute function public.number_change();
create or replace trigger docs_1_newest before insert or update on public.docs
  for each row execute function public.keep_newest();
create or replace trigger docs_2_number before insert or update on public.docs
  for each row execute function public.number_change();

-- Access: signed-in people only, and only their own rows. Answers can be added but never changed.
alter table public.events enable row level security;
alter table public.docs enable row level security;
revoke all on public.events, public.docs from anon, authenticated;
revoke all on sequence public.sync_seq from anon, authenticated;
grant select, insert on public.events to authenticated;
grant select, insert, update on public.docs to authenticated;
grant usage on sequence public.sync_seq to authenticated;

drop policy if exists "read own" on public.events;
drop policy if exists "add own" on public.events;
drop policy if exists "read own" on public.docs;
drop policy if exists "add own" on public.docs;
drop policy if exists "change own" on public.docs;
create policy "read own" on public.events for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own" on public.events for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "read own" on public.docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own" on public.docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "change own" on public.docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

notify pgrst, 'reload schema';
