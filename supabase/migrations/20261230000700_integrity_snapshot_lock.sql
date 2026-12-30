-- Phase 3B: snapshot isolation + single active run per scope.
create table if not exists public.media_integrity_snapshot (
  run_id text not null references public.media_integrity_runs(run_id),
  media_id bigint not null,
  expected_sha256 text,
  storage_path text not null,
  storage_bucket text not null,
  primary key (run_id, media_id)
);
alter table public.media_integrity_snapshot enable row level security;
drop policy if exists snapshot_read on public.media_integrity_snapshot;
create policy snapshot_read on public.media_integrity_snapshot for select using (private.is_owner_or_operator());
revoke insert, update, delete on public.media_integrity_snapshot from anon, authenticated;
create unique index if not exists media_integrity_one_active_run
  on public.media_integrity_runs(scope) where status in ('queued','running');
-- Rollback: drop index, policy, table.
