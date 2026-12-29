# Embassey Business & Distribution OS — Enterprise Product Charter
**Status:** Proposed target architecture; not a claim of current implementation  
**Owner:** Embassey Group  
**Baseline branch:** audit/phase-1-baseline  
**Decision principle:** build a reliable, modular business operating platform; integrate best-in-class specialist providers where rebuilding their core technology would be wasteful.

## 1. Product ambition

Evolve Embassey Distribution OS from a content/distribution command centre into an enterprise-grade, multi-tenant business operating platform that can compete across the product categories represented by ElevenLabs, Serlzo and GoHighLevel.

The ambition is not to copy their interfaces or claim parity prematurely:
- **ElevenLabs category:** voice, speech, conversational agents, transcription, dubbing and audio production.
- **Serlzo category:** creator commerce, landing pages, forms, CRM, email/SMS/WhatsApp follow-up, products, courses and communities.
- **GoHighLevel category:** agency CRM, pipelines, calendars, workflows, funnels, reputation, multi-location operations, reporting and white-label SaaS.
- **Embassey advantage:** connect these capabilities to a governed AI workforce, content intelligence, creative production, education workflows, African-market payments and communications, and a measurable distribution engine.

A capability is not enterprise-ready merely because a screen or prompt exists. It requires a working workflow, permissions, persistence, observability, tests, recovery and a customer outcome.

## 2. Product architecture: six connected suites

### A. Embassey Core — Business OS
- Multi-tenant organisations, workspaces, locations, brands and client accounts.
- Identity, SSO-ready authentication, MFA, RBAC/ABAC permissions and scoped service identities.
- CRM: contacts, companies, leads, opportunities, pipelines, activities, notes, tasks and consent/preferences.
- Unified customer timeline across forms, email, WhatsApp, web chat, calls, purchases and support.
- Calendar, appointment booking, team assignment, queues and human handoff.
- Products, offers, checkout orchestration, invoices/receipts, subscriptions and payment reconciliation.
- Reporting, exports, audit trails, data retention and tenant-level usage/billing.

### B. Embassey Engage — Omnichannel marketing and communications
- Campaigns, segments, forms, landing pages, funnels and conversion tracking.
- Email, SMS, WhatsApp, web chat and social publishing through approved provider adapters.
- Visual automation builder: trigger → conditions → actions → wait/retry → branch → handoff.
- Journey orchestration, suppression lists, consent enforcement, rate limits and delivery receipts.
- Template/version management, A/B tests, attribution and campaign analytics.
- Provider-neutral connector architecture; no direct dependence on one messaging vendor.

### C. Embassey Agents — AI workforce and voice
- Agent builder with goals, instructions, knowledge sources, tools, workflows and escalation policies.
- Text and voice agents, speech-to-text, text-to-speech, telephony integration, call recording/transcription where lawful, summaries and outcome tagging.
- Human handoff with full conversation context and CRM updates.
- Tool permissions, deterministic workflow steps, approval gates, sandbox simulation and regression evaluations.
- Model/provider adapters so voice, LLM and transcription vendors can be changed without rewriting business logic.
- Initial strategy: integrate providers such as ElevenLabs for specialist voice quality; build Embassey's orchestration, knowledge, CRM context, guardrails, analytics and customer workflows. Reconsider in-house voice models only when usage, cost and research capacity justify it.

### D. Embassey Studio — Content and creative operations
- Platform/format-aware content generation, editing and faithful previews.
- Winner Intelligence: learn reusable patterns, never plagiarise text, assets or identity.
- Approved asset library, brand/rights/provenance records and creative lineage.
- Image, video, voiceover, dubbing, subtitles, thumbnails and walkthrough production.
- Visual quality gate based on the actual media asset, not self-reported metadata alone.
- Per-item approval, correction queue, version history and distribution receipts.

### E. Embassey Commerce & Learning
- Digital storefront, service catalogue, product/course enrolment and cohorts.
- LMS: lessons, assessments, certificates, learner progress, attendance and instructor workflows.
- Community spaces, events, webinars, memberships and recurring access.
- Payment adapters suitable for Nigeria and international customers, including Bachs where supported.
- Revenue, refunds, fulfilment, access entitlement and reconciliation workflows.

### F. Embassey Intelligence — Data and optimisation
- Unified event model and customer identity resolution with consent-aware matching.
- Cross-suite analytics: acquisition, funnel conversion, response time, sales, retention, learning outcomes and content performance.
- AI recommendations grounded in actual account data and evidence.
- Experimentation, attribution, cohort analysis and explainable operational insights.
- Tenant-specific data export, retention, deletion and audit reporting.

## 3. Enterprise platform foundations

These are cross-cutting requirements, not optional later polish.

### Security and tenancy
- Enforce tenant isolation in the database and server-side authorization; never trust client-supplied tenant IDs.
- Least-privilege RBAC/ABAC, MFA, secure session strategy, scoped API credentials and rotation.
- Secrets only in server-side secret stores; no service-role keys in browsers, source, prompts or logs.
- Encryption in transit and at rest; documented key management and incident response.
- Secure upload validation, malware scanning where appropriate, signed URLs, file-size/type limits and retention policies.
- Threat modelling, dependency scanning, secret scanning, penetration testing and vulnerability remediation.

### Reliability and operations
- Durable job queue with retries, exponential backoff, idempotency keys, dead-letter queues and replay controls.
- Transactional outbox for external side effects; per-recipient and per-channel delivery receipts.
- Structured logs, metrics, traces, alerting, SLOs, error budgets and operational runbooks.
- Backups with tested restore procedures; disaster recovery objectives (RPO/RTO) documented.
- Rate limiting, abuse prevention, quotas, tenant usage metering and graceful degradation.
- API versioning, webhooks with signatures/replay protection, connector health and circuit breakers.

### Governance and trust
- Immutable audit events for sensitive actions and administrative changes.
- Human approval for regulated, financial, reputational, sensitive or irreversible actions.
- AI agents receive explicit tool scopes; no unrestricted access to customer data or money movement.
- Exact-content approval for external communications; approval is separate from scheduling and publishing.
- Consent, opt-out, retention, data residency and regional legal requirements built into workflows.
- Evidence-backed claims and policy versioning; an AI model cannot certify its own compliance.

### Product quality
- Automated unit, integration, contract, browser E2E, load, accessibility and security tests.
- Staging environment and synthetic test tenants before production changes.
- Release trains, feature flags, rollback, migration rehearsals and change records.
- Responsive, accessible, fast UI with tenant-level configuration and localisation.
- Support tooling, customer onboarding, status page, documentation and service-level definitions.

## 4. Reference technical architecture

Retain the current Vanilla-first frontend and Cloudflare/Supabase foundation for the first hardened release, but introduce clear service boundaries. Avoid a premature microservices rewrite.

- **Web app:** HTML/CSS/JavaScript initially; modular UI boundaries and typed contracts. React/Vite may be adopted for a later suite only through an explicit migration decision.
- **Edge/API:** Cloudflare Workers with versioned REST endpoints, webhook ingress, tenant authorization and provider adapters.
- **Database:** Supabase Postgres with tenant-scoped RLS, reviewed migrations, constraints, indexes and audit/event tables.
- **Authentication:** Supabase Auth initially, hardened session handling; SSO/SAML/OIDC architecture reserved for enterprise tier.
- **Storage:** private Supabase Storage buckets, tenant-scoped object paths, signed access, media metadata and provenance.
- **Async processing:** durable queue/workflow layer with idempotent workers, retries and dead-letter handling.
- **AI orchestration:** provider-neutral model gateway; prompt/version registry; tool permissions; evaluation harness; human escalation.
- **Voice:** adapter to ElevenLabs or other providers; store provider references and usage receipts, not vendor secrets in client code.
- **Observability:** structured logs, error monitoring, traces, usage metrics and audit events.
- **Delivery:** Cloudflare Pages/Workers, GitHub Actions CI/CD, environment separation and rollback.

The current production Supabase project has legacy data and incomplete migration provenance. Do not apply a new enterprise schema to it until schema reconciliation, migration history recovery, staging validation and a tested backup/restore are complete.

## 5. Competitive capability map

| Capability | ElevenLabs benchmark | Serlzo benchmark | GoHighLevel benchmark | Embassey target |
|---|---|---|---|---|
| Voice generation and agents | Core strength | AI assistant/agent | AI employee/voice features | Provider-integrated voice suite with Embassey agent orchestration |
| CRM and pipeline | Connected integrations | Built-in CRM | Core strength | Unified multi-tenant CRM |
| Funnels, forms, pages | Agent/workflow entry points | Core strength | Core strength | Conversion studio with reusable templates |
| Email/SMS/WhatsApp | Agent channels | Core strength | Core strength | Consent-aware omnichannel Engage |
| Workflow automation | Visual agent workflows | Business automations | Extensive workflow builder | Durable visual automation engine |
| Courses and communities | Not core focus | Core strength | Available capabilities | Native education and community workflows |
| Agency/white-label | Enterprise workspaces | Team/workspace capabilities | Core strength | Multi-workspace, client subaccounts and white-label tier |
| Content/creative intelligence | Creative generation | AI-assisted pages/content | Marketing tools | Deep platform-aware content and media production |
| Governance | Enterprise-grade controls | Product-level controls | Agency controls | Evidence-first, per-item human authority and auditability |
| African-market operations | Global provider | Naira/local payments highlighted | Integrations/payments vary | Local payment, messaging, education and SME workflows as a differentiator |

This table is a strategic target map, not a verified feature-by-feature product benchmark or a claim that Embassey currently implements these capabilities.

## 6. Delivery strategy: prove a narrow, valuable wedge first

### Release 1 — Harden the existing Distribution OS
- Reconcile live database schema and migration provenance.
- Fix policy-evidence deadlock without weakening compliance.
- Complete real media upload, asset provenance and actual visual QA.
- Implement persistent per-item correction queue and bounded correction/resubmission.
- Complete platform-specific editors/previews and browser E2E.
- Add tenant model only after a reviewed staging migration plan.
- Secure sessions, secrets, audit logs, pagination, stale-render handling and backup/restore.
- Keep all external actions approval-gated.

### Release 2 — Engage + lightweight CRM
- Tenant/workspace/location model.
- Contacts, companies, consent, lead capture, pipeline and activity timeline.
- Forms, landing pages and funnel analytics.
- Email and WhatsApp provider adapters with delivery receipts and opt-out handling.
- Visual automation MVP with durable jobs, idempotency and audit logs.

### Release 3 — Agents + voice
- Knowledge-grounded web/chat agent.
- Tool permissions, simulation/evaluation and human handoff.
- Voice provider integration, inbound use case, then outbound only with explicit consent and legal review.
- Call summaries, transcript controls, usage metering and quality dashboards.

### Release 4 — Commerce, LMS and agency scale
- Products, checkout, receipts, subscriptions and entitlements.
- Courses, cohorts, communities and webinars.
- Client workspaces, white-label branding, usage billing and reseller controls.
- Advanced attribution, reputation and multi-location operations.

## 7. Launch gates and measurable proof

No capability is marked complete until its evidence is attached:
1. Functional acceptance test and browser E2E evidence.
2. Tenant-isolation and authorization tests.
3. Provider contract tests and successful sandbox receipts.
4. Failure/retry/idempotency and dead-letter tests.
5. Load and latency results against declared SLOs.
6. Security review and secret scan.
7. Backup/restore evidence for data-bearing releases.
8. Accessibility and responsive checks.
9. Usage/cost metering and operational dashboard.
10. Customer pilot outcome with permissioned evidence.

Suggested initial SLO targets to validate in pilot (not current guarantees):
- 99.9% monthly availability for core authenticated application after production hardening.
- p95 API latency below 500 ms for ordinary read operations, excluding external provider latency.
- 100% idempotency for retried external side-effect jobs.
- 100% audit coverage for privileged actions.
- Zero cross-tenant data exposure in automated isolation tests.

## 8. Commercial positioning

Position Embassey as an **AI-powered Business Growth and Operations OS for African creators, educators, agencies and SMEs**, with a path to global customers.

Lead with a coherent outcome rather than a long feature checklist:
- Capture and organise leads.
- Convert with funnels, offers and local payments.
- Follow up through consent-aware messaging.
- Serve customers with AI agents and human handoff.
- Create and distribute high-quality content.
- Deliver courses, services and communities.
- Measure revenue and operational performance.

Do not market as an ElevenLabs, Serlzo or GoHighLevel replacement until the corresponding capability has passed the release gates above. Compete on workflow integration, local context, trust, education-sector depth and measurable customer outcomes—not on unsupported parity claims.
