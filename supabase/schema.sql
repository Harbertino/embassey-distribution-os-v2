-- Embassey Distribution OS — core schema (Supabase Postgres, free tier)
-- RLS on every table. Exact-text gate enforced in DB. Auto-send OFF enforced in DB.
create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id),
  role text not null check (role in ('owner','operator','viewer')),
  created_at timestamptz default now()
);

create table if not exists channels (
  id text primary key,               -- e.g. fb-academy, gbp-academy, web-main
  partition text not null check (partition in ('facebook','google','website','other')),
  name text not null,
  handle text,
  division text,
  verified boolean,
  status text not null default 'asleep',
  followers int,
  meta jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists pipeline_posts (
  id bigint generated always as identity primary key,
  channel_id text references channels(id),
  title text not null,
  body text not null check (length(trim(body)) > 0),
  format text,
  originator text,                   -- source LLM / AI Employee, honestly recorded
  status text not null default 'awaiting' check (status in ('drafted','awaiting','approved','scheduled','live','parked')),
  target_at timestamptz,
  media_id bigint,
  media_waiver boolean not null default false,  -- explicit text-only waiver by owner
  approved_exact_text text,          -- snapshot at approval; publish must match byte-for-byte
  approved_at timestamptz,
  approved_by uuid references auth.users(id),
  permalink text,
  dedupe_key text generated always as (channel_id || ':' || md5(lower(trim(body)))) stored,
  created_at timestamptz default now()
);
create unique index if not exists pipeline_dedupe_live
  on pipeline_posts(dedupe_key) where status in ('awaiting','approved','scheduled','live');

create table if not exists media_assets (
  id bigint generated always as identity primary key,
  kind text check (kind in ('poster','thumbnail','reel_cover','photo','video','flyer')),
  storage_path text,
  hook text check (hook is null or array_length(regexp_split_to_array(trim(hook),'\s+'),1) <= 6),
  qa_score int check (qa_score between 0 and 100),
  qa_passed boolean generated always as (qa_score >= 95) stored,
  created_at timestamptz default now()
);
alter table pipeline_posts add constraint media_fk foreign key (media_id) references media_assets(id);

-- Approval gate: no approval without exact text snapshot + (QA-passed media OR waiver)
create or replace function enforce_approval_gate() returns trigger language plpgsql as $$
begin
  if new.status = 'approved' and old.status is distinct from 'approved' then
    if new.approved_exact_text is null or new.approved_exact_text <> new.body then
      raise exception 'exact-text gate: approved snapshot must equal body';
    end if;
    if not new.media_waiver and not exists (
      select 1 from media_assets m where m.id = new.media_id and m.qa_passed) then
      raise exception 'media gate: QA-passed media or explicit text-only waiver required';
    end if;
    new.approved_at := coalesce(new.approved_at, now());
  end if;
  if new.status in ('scheduled','live') and old.status not in ('approved','scheduled') then
    raise exception 'cannot schedule/publish unapproved post';
  end if;
  return new;
end $$;
drop trigger if exists approval_gate on pipeline_posts;
create trigger approval_gate before update on pipeline_posts
  for each row execute function enforce_approval_gate();

create table if not exists inbox_threads (
  id bigint generated always as identity primary key,
  door text not null check (door in ('facebook','google','website','other')),
  channel_id text references channels(id),
  kind text,                         -- dm, comment, review, listing_update, article, payment
  external_id text,
  needs_reply boolean default false,
  escalation text check (escalation in ('money','complaint','personal')),
  updated_at timestamptz default now(),
  unique(door, external_id)
);

create table if not exists mailbox_envelopes (
  id bigint generated always as identity primary key,
  topic text not null,
  from_node text not null,
  to_node text not null,
  priority text default 'normal',
  source text, evidence text,
  gate text,                         -- publish/send/spend/delete/credential park here
  idempotency_key text unique,
  status text default 'queued' check (status in ('queued','claimed','acked','parked','dead')),
  ttl_at timestamptz,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists drive_assets (
  id bigint generated always as identity primary key,
  drive_id text unique not null,
  folder_key text not null check (folder_key in
    ('dlcd-oshodi','evolve-camp','hyperscalers','mentors','nafowa','testimonials','unfiltered','certificates','abuja')),
  -- ^ allowlist: ONLY the 9 owner-shared folders. Entire-Drive rows cannot exist.
  name text, kind text, division text,
  restricted boolean not null default false,  -- sensitive identity/keys/bank: no preview
  qa_passed boolean default false,
  created_at timestamptz default now()
);

create table if not exists governance_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
insert into governance_settings(key,value) values ('auto_send','false'::jsonb)
  on conflict (key) do nothing;
-- auto-send can never be enabled by app code; owner changes it in SQL console only, with receipt.
create or replace function forbid_auto_send() returns trigger language plpgsql as $$
begin
  if new.key='auto_send' and new.value <> 'false'::jsonb then
    raise exception 'auto-send OFF is locked; owner SQL-console change with receipt only';
  end if; return new;
end $$;
drop trigger if exists auto_send_lock on governance_settings;
create trigger auto_send_lock before insert or update on governance_settings
  for each row execute function forbid_auto_send();

create table if not exists launch_gates (
  id text primary key, title text not null,
  closed boolean default false,
  evidence_receipt text check (not closed or length(trim(evidence_receipt)) >= 20),
  closed_at timestamptz
);

create table if not exists audit_log (
  id bigint generated always as identity primary key,
  actor text, action text not null, detail jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- RLS: authenticated owner/operator read-write; viewer read; anon nothing.
-- Role check via security-definer helper: a policy on profiles must never
-- query profiles directly (42P17 recursion, fixed live 28 Dec 2026, schema-v4).
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;
create or replace function private.is_owner_or_operator()
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$ select exists (select 1 from public.profiles p
  where p.id = auth.uid() and p.role in ('owner','operator')) $$;
revoke all on function private.is_owner_or_operator() from public;
grant execute on function private.is_owner_or_operator() to authenticated;
do $$ declare t text; begin
  foreach t in array array['profiles','channels','pipeline_posts','media_assets','inbox_threads',
    'mailbox_envelopes','drive_assets','governance_settings','launch_gates','audit_log'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists auth_read on %I', t);
    execute format('create policy auth_read on %I for select to authenticated using (true)', t);
    execute format('drop policy if exists owner_write on %I', t);
    execute format($p$create policy owner_write on %I for all to authenticated
      using (private.is_owner_or_operator())
      with check (private.is_owner_or_operator())$p$, t);
  end loop;
end $$;
