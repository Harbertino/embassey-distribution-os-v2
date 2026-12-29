-- Fix 42P17: owner_write FOR ALL on profiles queried profiles itself,
-- so every authenticated read recursed. Role check now runs through a
-- security-definer helper in a non-exposed schema (bypasses RLS as owner).
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_owner_or_operator()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('owner','operator')
  );
$$;
revoke all on function private.is_owner_or_operator() from public;
grant execute on function private.is_owner_or_operator() to authenticated;

do $$ declare t text; begin
  foreach t in array array['profiles','channels','pipeline_posts','media_assets',
    'inbox_threads','mailbox_envelopes','drive_assets','governance_settings',
    'launch_gates','audit_log','connector_health','sync_runs'] loop
    execute format('drop policy if exists owner_write on public.%I', t);
    execute format($p$create policy owner_write on public.%I for all to authenticated
      using (private.is_owner_or_operator())
      with check (private.is_owner_or_operator())$p$, t);
  end loop;
end $$;
