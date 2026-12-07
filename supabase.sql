-- Rode este script uma vez no Supabase: SQL Editor > New query > Run

create table if not exists public.english_progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.english_progress enable row level security;

-- Cada usuário só enxerga e altera a própria linha.
create policy "eng_select_own" on public.english_progress
  for select using (auth.uid() = user_id);

create policy "eng_insert_own" on public.english_progress
  for insert with check (auth.uid() = user_id);

create policy "eng_update_own" on public.english_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "eng_delete_own" on public.english_progress
  for delete using (auth.uid() = user_id);
