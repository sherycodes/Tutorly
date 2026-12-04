create type companion_voice as enum (
    'male',
    'female'
);

create type teaching_style as enum (
    'formal',
    'casual'
);

create type companion_subject as enum (
   'maths', 
   'science', 
   'language', 
   'history', 
   'coding', 
   'economics'
);

create table public.companions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
    name text not null check (char_length(trim(name)) between 2 and 50),
    topic text not null check (char_length(trim(topic)) between 2 and 200),
    subject companion_subject not null,
    voice companion_voice not null,
    style teaching_style not null,
    duration_minutes int not null check
    (duration_minutes between 5 and 60),
    is_public boolean not null default false,
    created_at timestamptz not null default now(), 
    updated_at timestamptz not null default now() 
);

create extension if not exists moddatetime with schema extensions;

create trigger handle_updated_at
before update on public.companions
for each row execute function extensions.moddatetime (updated_at);

create index idx_companions_user_id on public.companions (user_id);
create index idx_companions_subject on public.companions (subject);

alter table public.companions enable row level security;

create policy "Users can view public companions and their own."
on public.companions for select
to authenticated
using (
    is_public = true
    or (select auth.uid()) = user_id
);

create policy "Users can create a new companion."
on public.companions for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their companion."
on public.companions for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their companion."
on public.companions for delete
to authenticated
using ((select auth.uid()) = user_id);