-- =====================================================================
-- Supabase Schema für die Packliste PWA (mit Row Level Security)
-- Einfach im Supabase Dashboard unter "SQL Editor" einfügen & ausführen.
-- =====================================================================

create table if not exists public.packliste_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- Row Level Security aktivieren: Nur der eingeloggte Nutzer darf eigene Daten sehen/ändern
alter table public.packliste_state enable row level security;

drop policy if exists "Users can read own packliste" on public.packliste_state;
create policy "Users can read own packliste"
  on public.packliste_state
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own packliste" on public.packliste_state;
create policy "Users can insert own packliste"
  on public.packliste_state
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own packliste" on public.packliste_state;
create policy "Users can update own packliste"
  on public.packliste_state
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Hinweis: In Supabase unter Authentication -> Providers -> Email sicherstellen,
-- dass "Email" aktiviert ist. Für die schnelle private Nutzung kannst du unter
-- Authentication -> Users direkt deinen eigenen Benutzer anlegen (dann brauchst du
-- nicht mal eine Bestätigungs-Mail).
