create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  score integer not null check (score between 0 and 100),
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
alter table public.lesson_progress enable row level security;
create policy "Users read own progress" on public.lesson_progress for select using (auth.uid() = user_id);
create policy "Users write own progress" on public.lesson_progress for insert with check (auth.uid() = user_id);
create policy "Users update own progress" on public.lesson_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
