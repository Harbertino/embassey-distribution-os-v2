# Staging browser-origin alignment

Date: 2026-12-30

## Verified deployment origin

The active Cloudflare Pages staging deployment is:

- Project: embassey-distribution-os-staging
- Deployment: 39b746ea-8a0d-4430-836e-65664ce6ca13
- Browser origin: https://39b746ea.embassey-distribution-os-staging.pages.dev
- Stable project domain: https://embassey-distribution-os-staging.pages.dev
- Deployment branch: staging
- Deployment stage: deploy / success

## Edge Function change

The staging-only `media-upload` Edge Function now allows exactly the stable Pages project domain and the currently verified deployment origin. It does not allow wildcard Pages preview origins or arbitrary subdomains.

JWT verification remains enabled. The function remains bound to the isolated staging Supabase project and private `edos-staging-media` bucket.

## Release gate

The application configuration remains `storageEnabled: false`. Do not enable uploads until authenticated browser-origin upload tests pass, including ownership/RLS and negative security tests. Production Worker and production database remain untouched.
