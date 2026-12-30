-- Phase 3 slice 1 (owner approved 30 Dec 2026): audit + integrity schema,
-- SR-001 O2 operator redacted view. Staging first. Application-level append-only.
create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in ('derivative_created','qa_changed','approval_granted','approval_invalidated','integrity_mismatch','integrity_download_error','session_reauth','upload_retry')),
  actor_type text not null check (actor_type in ('owner','operator','system','cron')),
  actor_id uuid,
  source text not null,
  correlation_id text,
  media_id bigint references public.media_assets(id) on delete set null,
  post_id bigint references public.pipeline_posts(id) on delete set null,
  detail jsonb not null default '{}'::jsonb check (octet_length(detail::text) <= 4096),
  created_at timestamptz not null default now()
);
create table if not exists public.media_integrity_runs (
  run_id text primary key,
  scope text not null check (scope in ('daily_approved','weekly_full')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  status text not null default 'running' check (status in ('queued','running','completed','partial','failed','cancelled')),
  snapshot_metadata jsonb not null default '{}'::jsonb,
  expected_item_count int not null default 0,
  processed_item_count int not null default 0,
  result_counts jsonb not null default '{}'::jsonb,
  cursor_checkpoint bigint,
  failure_information text
);
create table if not exists public.media_integrity_audits (
  id bigint generated always as identity primary key,
  run_id text not null references public.media_integrity_runs(run_id),
  media_id bigint not null references public.media_assets(id),
  expected_sha256 text,
  actual_sha256 text,
  result text not null check (result in ('match','mismatch','download_error','not_found','skipped')),
  error_code text,
  checked_at timestamptz not null default now(),
  unique (run_id, media_id)
);
alter table public.audit_events enable row level security;
alter table public.media_integrity_runs enable row level security;
alter table public.media_integrity_audits enable row level security;
drop policy if exists audit_owner_operator_read on public.audit_events;
create policy audit_owner_operator_read on public.audit_events for select using (private.is_owner_or_operator());
drop policy if exists integrity_runs_read on public.media_integrity_runs;
create policy integrity_runs_read on public.media_integrity_runs for select using (private.is_owner_or_operator());
drop policy if exists integrity_audits_read on public.media_integrity_audits;
create policy integrity_audits_read on public.media_integrity_audits for select using (private.is_owner_or_operator());
revoke insert, update, delete on public.audit_events, public.media_integrity_runs, public.media_integrity_audits from anon, authenticated;

create or replace function public.edos_audit(p_event text, p_media bigint, p_post bigint, p_detail jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_actor uuid := auth.uid(); v_role text;
begin
  select role into v_role from public.profiles where id = v_actor;
  insert into public.audit_events(event_type, actor_type, actor_id, source, media_id, post_id, detail)
  values (p_event,
    case when v_role='owner' then 'owner' when v_role='operator' then 'operator' else 'system' end,
    v_actor, 'db_trigger', p_media, p_post,
    coalesce(p_detail,'{}'::jsonb));
end $$;
revoke execute on function public.edos_audit(text,bigint,bigint,jsonb) from public, anon, authenticated;

create or replace function public.edos_audit_media_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op='INSERT' and new.parent_asset_id is not null then
    perform public.edos_audit('derivative_created', new.id, null,
      jsonb_build_object('aspect', new.transform->>'aspect','parent_media_id', new.parent_asset_id));
  elsif tg_op='UPDATE' and new.qa_status is distinct from old.qa_status then
    perform public.edos_audit('qa_changed', new.id, null,
      jsonb_build_object('qa_from', old.qa_status,'qa_to', new.qa_status));
  end if;
  return new;
end $$;
drop trigger if exists edos_audit_media on public.media_assets;
create trigger edos_audit_media after insert or update of qa_status on public.media_assets
  for each row execute function public.edos_audit_media_change();

create or replace function public.edos_audit_post_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status='approved' and old.status is distinct from 'approved' then
    perform public.edos_audit('approval_granted', new.media_id, new.id, jsonb_build_object('result','approved'));
  elsif old.status='approved' and new.status='awaiting' then
    perform public.edos_audit('approval_invalidated', new.media_id, new.id, jsonb_build_object('reason','qa_downgrade_or_undo'));
  end if;
  return new;
end $$;
drop trigger if exists edos_audit_post on public.pipeline_posts;
create trigger edos_audit_post after update of status on public.pipeline_posts
  for each row execute function public.edos_audit_post_change();

-- SR-001 O2: operator redacted view (server-side redaction)
create or replace view public.media_operator_view
with (security_invoker = true) as
  select id, kind, qa_status, transform->>'aspect' as aspect, upload_status, created_at
  from public.media_assets;
grant select on public.media_operator_view to authenticated;

-- Rollback: drop view, triggers, functions, tables (export audit first).
