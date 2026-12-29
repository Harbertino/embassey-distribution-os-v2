-- Phase 2B: queue, cron registry, owner bootstrap. Zero-stack, gates intact.
create table if not exists public.queue_posts (
  id bigint generated always as identity primary key,
  channel_id text references public.channels(id),
  title text, body text, format text,
  status text not null check (status in ('scheduled','delivered')),
  scheduled_at timestamptz, permalink text, external_id text,
  external_ref text unique, created_at timestamptz default now()
);
create table if not exists public.cron_registry (
  id text primary key, title text, schedule text not null,
  owner text, purpose text, enabled boolean not null default true,
  last_receipt text, updated_at timestamptz default now()
);
alter table public.queue_posts enable row level security;
alter table public.cron_registry enable row level security;
drop policy if exists queue_read on public.queue_posts;
create policy queue_read on public.queue_posts for select to authenticated using (true);
drop policy if exists cron_read on public.cron_registry;
create policy cron_read on public.cron_registry for select to authenticated using (true);
-- Owner bootstrap: when Harbert's owner email is created/invited in Auth,
-- profile role=owner is created automatically. No password is set by code.
create or replace function public.bootstrap_owner_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if lower(new.email) in ('eekonsult@gmail.com','aichiefpriestofficial@gmail.com') then
    insert into public.profiles(id, role) values (new.id, 'owner')
    on conflict (id) do nothing;
  end if;
  return new;
end $$;
drop trigger if exists on_auth_user_owner_bootstrap on auth.users;
create trigger on_auth_user_owner_bootstrap after insert on auth.users
  for each row execute function public.bootstrap_owner_profile();
create or replace view public.v_live_counts with (security_invoker=true) as
select
 (select count(*) from public.channels) as channels,
 (select count(*) from public.pipeline_posts) as pipeline,
 (select count(*) from public.pipeline_posts where status='awaiting') as awaiting,
 (select count(*) from public.pipeline_posts where status='scheduled') as scheduled,
 (select count(*) from public.pipeline_posts where status='live') as live,
 (select count(*) from public.inbox_threads) as inbox_threads,
 (select count(*) from public.mailbox_envelopes) as mailbox_envelopes,
 (select count(*) from public.drive_assets) as drive_assets,
 (select count(*) from public.connector_health where status='live') as connectors_live,
 (select count(*) from public.connector_health) as connectors_total,
 (select count(*) from public.launch_gates where closed) as gates_closed,
 (select count(*) from public.launch_gates) as gates_total,
 (select count(*) from public.queue_posts) as queue_posts,
 (select count(*) from public.cron_registry where enabled) as crons_enabled;
