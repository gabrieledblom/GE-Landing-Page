-- GE Studio — väntelista
-- Kör detta i Supabase → SQL Editor → New query → Run.

create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text        not null,
  company     text,
  business    text,
  source      text        default 'landing',
  user_agent  text,
  created_at  timestamptz not null default now()
);

-- En rad per e-postadress. Ger 409 tillbaka till formuläret vid dubblett.
create unique index if not exists waitlist_email_key
  on public.waitlist (lower(email));

create index if not exists waitlist_created_at_idx
  on public.waitlist (created_at desc);

-- Row Level Security på, utan policies: bara service-role-nyckeln
-- (som bara finns på servern) kommer åt tabellen. Anon-nyckeln kan
-- varken läsa eller skriva.
alter table public.waitlist enable row level security;
