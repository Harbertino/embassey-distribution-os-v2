-- STAGING ONLY. Do not apply to the production project.
-- Private per-user media bucket. Edge Function performs byte-signature validation
-- before calling Storage with the caller's JWT; RLS is the second boundary.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('edos-staging-media','edos-staging-media',false,26214400,
  array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "edos staging owner read" on storage.objects;
create policy "edos staging owner read" on storage.objects
for select to authenticated
using (bucket_id = 'edos-staging-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "edos staging owner insert" on storage.objects;
create policy "edos staging owner insert" on storage.objects
for insert to authenticated
with check (bucket_id = 'edos-staging-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "edos staging owner update" on storage.objects;
create policy "edos staging owner update" on storage.objects
for update to authenticated
using (bucket_id = 'edos-staging-media' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'edos-staging-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "edos staging owner delete" on storage.objects;
create policy "edos staging owner delete" on storage.objects
for delete to authenticated
using (bucket_id = 'edos-staging-media' and (storage.foldername(name))[1] = auth.uid()::text);
