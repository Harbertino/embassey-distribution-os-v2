-- Phase 2: database-level QA approval gate (staging first).
-- Approval transition requires attached media QA passed + exact SHA binding.
create or replace function public.edos_enforce_approval_qa_gate()
returns trigger language plpgsql as $$
declare m record;
begin
  if new.status = 'approved' and new.media_id is not null then
    select id, sha256, qa_status into m from public.media_assets where id = new.media_id;
    if not found then
      raise exception 'Approval rejected: attached media not found';
    end if;
    if m.qa_status <> 'passed' then
      raise exception 'Approval rejected: media QA is %, must be passed', m.qa_status;
    end if;
    if m.sha256 is null or m.sha256 !~ '^[a-f0-9]{64}$' then
      raise exception 'Approval rejected: media SHA-256 missing or invalid';
    end if;
    if new.approved_media_id is distinct from m.id
       or new.approved_media_sha256 is distinct from m.sha256 then
      raise exception 'Approval rejected: binding must equal exact media_id and SHA-256';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists edos_approval_qa_gate on public.pipeline_posts;
create trigger edos_approval_qa_gate
  before insert or update on public.pipeline_posts
  for each row execute function public.edos_enforce_approval_qa_gate();

-- Rollback: drop trigger edos_approval_qa_gate on public.pipeline_posts;
-- drop function public.edos_enforce_approval_qa_gate();
