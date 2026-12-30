# Staging media infrastructure — implementation contract

**Status:** staging bucket, metadata migration, and JWT-verified Edge Function are deployed to the isolated staging Supabase project. Browser uploads remain disabled pending complete authenticated end-to-end verification. Production is untouched.

## Required boundary

- Private bucket: `edos-staging-media`, 25 MiB limit, explicit MIME allowlist.
- Object key: `<authenticated-user-uuid>/<asset-uuid>/<sanitised-filename>`.
- RLS: authenticated users may select/insert/update/delete only objects whose first folder segment equals `auth.uid()`; no public bucket and no anonymous policy.
- Upload entrypoint: `supabase/functions/media-upload`. It authenticates the caller with `auth.getUser()`, enforces request size and MIME allowlist, checks the file signature, and writes through the caller's JWT so Storage RLS remains effective. No service-role key is used.
- Retrieval: private object access only via authenticated download or short-lived signed URL after owner-scoped authorization. Never persist public URLs.
- Browser configuration remains disabled until staging tests pass.

## Important limits

The function validates a small set of container signatures, not full media safety. It does not yet decode/re-encode images, inspect video streams with a hardened media parser, scan malware, strip EXIF/GPS metadata, transcode video, or create immutable derivatives. Those are explicit follow-on hardening requirements, not implied by a successful upload.

The Edge Function writes the private object and inserts its staging `media_assets` metadata row with owner, bucket, path, MIME, byte size, checksum, asset key and upload status. Dimensions/duration and media scanning remain follow-on QA. Metadata failure triggers deletion of the newly uploaded object.

## Deployment gate

1. Staging Supabase project and private bucket are provisioned.
2. Media metadata ownership migration is applied only in staging.
3. JWT-verified `media-upload` Edge Function is deployed to staging.
4. Browser integration is committed on `staging/deploy`; `storageEnabled` remains false.
5. Complete unauthenticated denial, cross-user denial, invalid signature, MIME mismatch, empty/oversized payload, duplicate path, owner upload/download, signed URL expiry and cleanup tests before enabling uploads.
6. Keep production untouched.

## Rollback

Disable the staging Edge Function, remove only staging test objects, then drop the four named policies and delete the staging bucket after confirming it contains no retained test evidence. Never run rollback against production.
