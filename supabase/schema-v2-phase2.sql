-- Embassey Distribution OS — Phase 2 schema (28 Dec 2026)
-- Live data + connectors + migration receipts. RLS on every new table.
alter table pipeline_posts add column if not exists external_ref text;
create unique index if not exists pipeline_external_ref_uq
  on pipeline_posts(external_ref) where external_ref is not null;
alter table inbox_threads add column if not exists external_ref text;
alter table mailbox_envelopes add column if not exists external_ref text;
create unique index if not exists mailbox_external_ref_uq
  on mailbox_envelopes(external_ref) where external_ref is not null;

create table if not exists connector_health (
  id text primary key,
  name text not null,
  status text not null check (status in ('live','ready','pending','blocked','draft-only')),
  job text not null,
  evidence text,
  checked_at timestamptz default now()
);

create table if not exists sync_runs (
  id bigint generated always as identity primary key,
  source text not null,
  entity text not null,
  source_count int,
  migrated_count int,
  duplicates_skipped int default 0,
  status text not null check (status in ('done','partial','blocked')),
  evidence text,
  created_at timestamptz default now(),
  unique(source, entity)
);

create index if not exists pipeline_status_target_idx on pipeline_posts(status, target_at);
create index if not exists pipeline_channel_status_idx on pipeline_posts(channel_id, status);
create index if not exists drive_folder_idx on drive_assets(folder_key);
create index if not exists inbox_door_reply_idx on inbox_threads(door, needs_reply);
create index if not exists mailbox_status_idx on mailbox_envelopes(status, created_at);

create or replace view v_live_counts as
select
  (select count(*) from channels) as channels,
  (select count(*) from pipeline_posts) as pipeline,
  (select count(*) from pipeline_posts where status='awaiting') as awaiting,
  (select count(*) from pipeline_posts where status='scheduled') as scheduled,
  (select count(*) from pipeline_posts where status='live') as live,
  (select count(*) from inbox_threads) as inbox_threads,
  (select count(*) from mailbox_envelopes) as mailbox_envelopes,
  (select count(*) from drive_assets) as drive_assets,
  (select count(*) from connector_health where status='live') as connectors_live,
  (select count(*) from connector_health) as connectors_total,
  (select count(*) from launch_gates where closed) as gates_closed,
  (select count(*) from launch_gates) as gates_total;

do $$ declare t text; begin
  foreach t in array array['connector_health','sync_runs'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists auth_read on %I', t);
    execute format('create policy auth_read on %I for select to authenticated using (true)', t);
    execute format('drop policy if exists owner_write on %I', t);
    execute format($p$create policy owner_write on %I for all to authenticated
      using (exists (select 1 from profiles p where p.id=auth.uid() and p.role in ('owner','operator')))
      with check (exists (select 1 from profiles p where p.id=auth.uid() and p.role in ('owner','operator')))$p$, t);
  end loop;
end $$;
revoke all on v_live_counts from anon;
grant select on v_live_counts to authenticated;
