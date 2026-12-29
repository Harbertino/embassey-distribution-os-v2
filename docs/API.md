# Embassey Distribution OS — Direct Injection API

Prepared 29 December 2026. No API keys, passwords, service-role keys or secret tokens belong in this document or in chat. Configure credentials only in the integrating application's secure environment/secret store.

## Surfaces

- Dashboard / PWA: https://embassey-distribution-os.eekonsult.workers.dev/
- Health check: `GET https://embassey-distribution-os.eekonsult.workers.dev/health`
- Repository (private; access must be granted by the owner): https://github.com/Harbertino/embassey-distribution-os
- Backend: Supabase Postgres + Auth + Row Level Security (RLS)
- Supabase project URL: https://hpyxxiwhcxjtbgojsiqt.supabase.co

## Current direct-injection route

There is currently **no public unauthenticated webhook**. Direct injection uses the authenticated Supabase REST API. The integrating application must sign in as an authorised owner/operator user, obtain that user's access token through Supabase Auth, and keep the Supabase publishable/anon key and user session in secure application configuration. Never use or share the Supabase service-role key for this integration.

### Create one or more approval drafts

`POST https://hpyxxiwhcxjtbgojsiqt.supabase.co/rest/v1/pipeline_posts`

Headers:

```http
apikey: <SUPABASE_PUBLISHABLE_KEY_FROM_SECURE_CONFIG>
Authorization: Bearer <AUTHORISED_USER_ACCESS_TOKEN>
Content-Type: application/json
Prefer: return=representation
```

Body (single object or array):

```json
[
  {
    "channel_id": "fb-academy",
    "title": "Post title",
    "body": "Exact post/package body",
    "format": "post",
    "originator": "External application name",
    "status": "awaiting",
    "external_ref": "stable-unique-id-from-source"
  }
]
```

Required fields: `channel_id`, `title`, `body`, `status`. Use `status: "awaiting"` for every injected item. Injection creates an approval draft only; it must never approve, schedule, publish or send. Exact-text + exact-visual approval remains mandatory and auto-send is OFF.

`external_ref` is the source system's stable idempotency reference. Reuse the same value when retrying the same item; do not create a new reference for a retry.

### Read approval queue

`GET https://hpyxxiwhcxjtbgojsiqt.supabase.co/rest/v1/pipeline_posts?status=eq.awaiting&select=id,channel_id,title,body,format,originator,status,target_at,external_ref,media_id,media_waiver&order=id&limit=25`

Use the same `apikey` and authorised-user `Authorization` headers.

### Attach media metadata

Create a `media_assets` row, then patch the draft's `media_id`:

`POST https://hpyxxiwhcxjtbgojsiqt.supabase.co/rest/v1/media_assets`

```json
{
  "kind": "poster",
  "storage_path": "https://example.com/poster.png",
  "hook": "Six words maximum"
}
```

`PATCH https://hpyxxiwhcxjtbgojsiqt.supabase.co/rest/v1/pipeline_posts?id=eq.<POST_ID>`

```json
{ "media_id": 123 }
```

Media must still pass relevance, destination aspect/format, focal-crop, visual-storytelling, neon Embassey colour and AI CHIEF cropped-headshot footer checks before approval. A media row alone is not approval.

## Destination channel IDs

- `fb-academy` — Embassey Digital and Tech Academy
- `fb-services` — Embassey Digital and Tech Services
- `fb-nerdc-lesson-planner` — DLPilot by Embassey
- `fb-vibe-coding-academy` — AI Vibe Coding Academy
- `fb-dlcd-hub` — DLCD Hub
- `fb-energy` — Embassey Energy
- `fb-vibes-studio` — Vibes Studio
- `gbp-academy`, `gbp-energy`, `gbp-services`, `gbp-synergy` — Google Business Profiles (one Google category; unverified profiles remain publish-gated)
- `yt-aichiefpriesttv` — AI CHIEF PRIEST TV
- `web-dlpilot`, `web-apply-portal`, `web-instant-id`, `web-academy-lms`, `web-energy-lovable`, `web-academy-services-netlify` — website destinations (preview-first)

## Content contract

Every injected package must follow the unified Embassey strategy:

1. Customer/client pain point and communicated need.
2. Storytelling in Embassey/AI CHIEF PRIEST voice; no generic content.
3. Our story/history, solution, value proposition, authority, expertise, achievements and milestones where relevant and verified.
4. Winners mechanics only — original words/assets; never copy a winner's text, claims, likeness or creative.
5. Destination-specific template, limits and aspect from generation.
6. Relevant visual storytelling with neon Embassey colours; no mismatched/cut picture, wrong landscape/portrait format or unrelated certificate/graduation/event image.
7. AI CHIEF cropped-headshot footer tag on every generated design.
8. Month-1 mode: educate, inspire and open possibilities; no selling/ads until the owner changes the phase.
9. AI CHIEF Approver checks alignment, template format, channel suitability, relevance, proof, claims and compliance before approval.
10. Money, income claims, mentor naming/tagging and personal matters remain owner-gated.

## Security boundary

- Do not paste API keys, passwords, OTPs, access tokens or service-role keys into chat, documents, source code or issue trackers.
- Store the publishable key and user session only in the integrating application's secure configuration.
- RLS permits writes only to authenticated owner/operator profiles.
- If a third-party application needs unattended injection, build a dedicated server-side endpoint/Edge Function with a scoped, revocable integration credential and server-side validation. Do not expose the service-role key to that application.
