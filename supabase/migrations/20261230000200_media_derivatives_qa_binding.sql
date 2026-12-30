-- Phase 2: persistent derivatives metadata, QA states, approval binding.
-- Staging first. Additive only; rollback = drop added columns/constraints.
alter table public.media_assets
  add column if not exists qa_status text not null default 'pending'
    check (qa_status in ('pending','passed','parked')),
  add column if not exists qa_reviewer text,
  add column if not exists qa_at timestamptz,
  add column if not exists transform jsonb not null default '{}'::jsonb,
  add column if not exists focal_x numeric check (focal_x is null or (focal_x >= 0 and focal_x <= 100)),
  add column if not exists focal_y numeric check (focal_y is null or (focal_y >= 0 and focal_y <= 100));

alter table public.pipeline_posts
  add column if not exists approved_media_id bigint references public.media_assets(id) on delete set null,
  add column if not exists approved_media_sha256 text
    check (approved_media_sha256 is null or approved_media_sha256 ~ '^[a-f0-9]{64}$');

create index if not exists media_assets_parent_idx on public.media_assets(parent_asset_id);
create index if not exists media_assets_qa_status_idx on public.media_assets(qa_status);

-- Rollback (manual, staging):
-- alter table public.pipeline_posts drop column if exists approved_media_sha256,
--   drop column if exists approved_media_id;
-- alter table public.media_assets drop column if exists focal_y,
--   drop column if exists focal_x, drop column if exists transform,
--   drop column if exists qa_at, drop column if exists qa_reviewer,
--   drop column if exists qa_status;
