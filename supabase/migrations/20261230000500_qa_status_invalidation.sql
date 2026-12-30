-- Phase 2 final invariant: QA status downgrade invalidates approval.
-- Reason: approval was bound to QA-passed exact media version; if QA is
-- withdrawn (passed -> pending/parked) the approval must not remain active.
-- Audit: post reopens to awaiting, binding cleared; media + Storage object
-- preserved. Transactional with the QA update; trigger fires only on
-- qa_status change, pipeline update does not touch media_assets (no recursion).
create or replace function public.edos_invalidate_approval_on_qa_change()
returns trigger language plpgsql as $$
begin
  if old.qa_status = 'passed' and new.qa_status in ('pending','parked') then
    update public.pipeline_posts
       set status='awaiting', approved_media_id=null, approved_media_sha256=null,
           approved_at=null, approved_by=null, approved_exact_text=null
     where approved_media_id = new.id and status='approved';
  end if;
  return new;
end $$;

drop trigger if exists edos_media_qa_change on public.media_assets;
create trigger edos_media_qa_change
  after update of qa_status on public.media_assets
  for each row execute function public.edos_invalidate_approval_on_qa_change();

-- Rollback: drop trigger edos_media_qa_change on public.media_assets;
-- drop function public.edos_invalidate_approval_on_qa_change();
-- Note: SHA-256 in media_assets is computed server-side at upload from the
-- received bytes and bound at approval; comparing metadata alone does not
-- prove current Storage byte integrity. Objects are immutable in app flow
-- (upsert:false, replace creates new asset); periodic re-hash audit is the
-- residual control for out-of-band Storage mutation.
