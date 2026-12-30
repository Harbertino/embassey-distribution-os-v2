# Staging media infrastructure — implementation contract

**Status:** prepared, not deployed. This specification is for a newly isolated Supabase staging project only. It must not be applied to the live production project.

## Required boundary

- Private bucket: `edos-staging-media`, 25 MiB limit, explicit MIME allowlist.
- Object key: `<authenticated-user-uuid>/<asset-uuid>/<sanitised-filename>`.
- RLS: authenticated users may select/insert/update/delete only objects whose first folder segment equals `auth.uid()`; no public bucket and no anonymous policy.
- Upload entrypoint: `supabase/functions/media-upload`. It authenticates the caller with `auth.getUser()`, enforces request size and MIME allowlist, checks the file signature, and writes through the caller's JWT so Storage RLS remains effective. No service-role key is used.
- Retrieval: private object access only via authenticated download or short-lived signed URL after owner-scoped authorization. Never persist public URLs.
- Browser configuration remains disabled until staging tests pass.

## Important limits

The function validates a small set of container signatures, not full media safety. It does not yet decode/re-encode images, inspect video streams with a hardened media parser, scan malware, strip EXIF/GPS metadata, transcode video, or create immutable derivatives. Those are explicit follow-on hardening requirements, not implied by a successful upload.

The function returns an object path only. A separate staging metadata transaction must create a `media_assets` row with owner, bucket, path, MIME, byte size, dimensions/duration, checksum, scan state, and derivative lineage. Until the live schema is reconciled in staging, this migration does not alter `public.media_assets`.

## Deployment gate

1. Create or nominate a dedicated staging Supabase project in the correct organization.
2. Apply `supabase/migrations/20261230000100_edos_staging_media_bucket.sql` only there.
3. Deploy the Edge Function to that staging project.
4. Test unauthenticated denial, cross-user read/write denial, invalid signature rejection, MIME mismatch, empty/oversized payload rejection, duplicate object path rejection, successful owner upload/download, signed URL expiry, and cleanup.
5. Add metadata transaction and browser integration only after those tests pass.
6. Keep production bucket configuration disabled and production untouched until explicit release approval.

## Rollback

Disable the staging Edge Function, remove only staging test objects, then drop the four named policies and delete the staging bucket after confirming it contains no retained test evidence. Never run rollback against production.
