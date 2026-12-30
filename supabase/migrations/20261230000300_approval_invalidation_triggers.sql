-- Phase 2: database-level approval invalidation (staging first).
-- Changing attached media or its stored SHA reopens approval; stale binding impossible.
create or replace function public.edos_invalidate_approval_on_media_change()
returns trigger language plpgsql as $$
begin
  if new.status = 'approved'
     and (new.media_id is distinct from old.media_id
          or new.approved_media_id is distinct from new.media_id) then
    new.status := 'awaiting';
    new.approved_media_id := null;
    new.approved_media_sha256 := null;
    new.approved_at := null;
    new.approved_by := null;
    new.approved_exact_text := null;
  end if;
  return new;
end $$;

drop trigger if exists edos_pipeline_media_change on public.pipeline_posts;
create trigger edos_pipeline_media_change
  before update on public.pipeline_posts
  for each row execute function public.edos_invalidate_approval_on_media_change();

create or replace function public.edos_invalidate_approval_on_sha_change()
returns trigger language plpgsql as $$
begin
  if new.sha256 is distinct from old.sha256 then
    update public.pipeline_posts
       set status='awaiting', approved_media_id=null, approved_media_sha256=null,
           approved_at=null, approved_by=null, approved_exact_text=null
     where approved_media_id = new.id and status='approved';
  end if;
  return new;
end $$;

drop trigger if exists edos_media_sha_change on public.media_assets;
create trigger edos_media_sha_change
  after update of sha256 on public.media_assets
  for each row execute function public.edos_invalidate_approval_on_sha_change();

-- Rollback: drop trigger edos_media_sha_change on public.media_assets;
-- drop trigger edos_pipeline_media_change on public.pipeline_posts;
-- drop function public.edos_invalidate_approval_on_sha_change();
-- drop function public.edos_invalidate_approval_on_media_change();
