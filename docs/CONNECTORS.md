# Connectors & API Keys (no secrets in repo — ever)

Keys live in Supabase/Cloudflare server env or Secure Vault. `.env.example` lists names only.
Free tiers only; no paid API usage without owner's explicit approval. No card for trials.

| Connector | Use | Key env name | State 28 Dec 2026 |
|---|---|---|---|
| Embassey Publisher (Meta Graph) | 7 FB Pages post/schedule/inbox/insights | META_SYSTEM_USER_TOKEN | Live; pages_messaging App Review pending for non-admin replies |
| Google Business Profile | 4 listings, reviews, posts, performance | GBP_OAUTH_CLIENT_ID/SECRET, GBP_REFRESH_TOKEN | Connected 28 Dec; reviews/posts/performance verified |
| Gemini | Mailbox adapter | GEMINI_API_KEY | Live free tier |
| Groq | Adapter + Whisper transcription | GROQ_API_KEY | Live free tier |
| OpenRouter | Adapter, `:free` models only | OPENROUTER_API_KEY | Live, $0 spend rule |
| Cloudflare Workers AI | Adapter | CLOUDFLARE_API_TOKEN | Live free pool |
| Google Drive | 9 shared folders only | GOOGLE_OAUTH_* | Live via Muse; PWA needs own OAuth |
| Bachs | Products/payment links/attribution | BACHS_API_KEY | Live products-write |
| Serlzo | Storefront | SERLZO_API_KEY | Live; recheck plan after 31 Dec 2026 |
| Vercel | Website projects/previews | VERCEL_TOKEN | Live (18 projects) |
| Netlify | Main website | NETLIFY_TOKEN | BLOCKED wrong account; owning-account token via Secure Vault |
| GitHub | This repo, Actions | (App install) | Connected as Harbertino |
| Supabase | DB/Auth/Storage | SUPABASE_URL, SUPABASE_ANON_KEY (public+RLS), SUPABASE_SERVICE_ROLE_KEY (server only) | Live ref hpyxxiwhcxjtbgojsiqt, schema v2, RLS, advisors clean 28 Dec |
| Google Auth (Supabase provider) | Owner "Continue with Google" sign-in | Client ID/Secret live ONLY in Supabase Auth provider settings — never repo/chat/app | PWA button + return handler shipped 28 Dec; provider enablement pending owner Google Cloud client (see below) |
| Cloudflare Pages/Workers | Hosting/cron/webhooks | CLOUDFLARE_API_TOKEN | Worker live phase 2 health verified 28 Dec; crons pending |

Rules: token fields stripped from all output; redirects disabled on authenticated requests;
429 = hard stop; approval gate before publish/send/spend; record every action + recipient.

## Google Auth setup (owner, one time)
1. Google Cloud Console (project ai-studio-applet-webapp-3d575 / 939729775040 or a
   dedicated project) → Google Auth Platform → Clients → Create client →
   Web application, name "Embassey Distribution OS".
   - Authorized JavaScript origin: `https://embassey-distribution-os.eekonsult.workers.dev`
   - Authorized redirect URI (exact): `https://hpyxxiwhcxjtbgojsiqt.supabase.co/auth/v1/callback`
2. Supabase dashboard → project embassey-distribution-os → Authentication →
   Sign In / Providers → Google → enable, paste Client ID + Client Secret there
   (never in chat/repo), save.
3. URL Configuration already set: Site URL + redirect allowlist =
   `https://embassey-distribution-os.eekonsult.workers.dev/` (verified 28 Dec).
4. Signup stays DISABLED: pre-create/invite the owner user
   (eekonsult@gmail.com or aichiefpriestofficial@gmail.com) in Supabase Auth
   first; the bootstrap trigger creates profiles role=owner. Then
   "Continue with Google" with that same Google account signs in.
   Strangers cannot self-register; RLS + profiles role gate all live data.
5. Proof: sign in on Windows/Android/iPhone, screenshot "Logged in with Google".
