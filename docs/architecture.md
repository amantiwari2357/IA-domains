# Domain Sites Architecture

## Tenancy model

- Tenant key: `DOMAIN_SLUG` / `NEXT_PUBLIC_DOMAIN_SLUG` env → `X-Domain` header.
- Backend `ManagedDomain` (apps/domains): slug, hostname, status,
  `branding` (published) vs `branding_draft` (never public),
  `theme_published_at`, `repo_path`.
- Public endpoints (AllowAny, cache TTL):
  - `/api/v1/public/domains/<slug>/theme/`
  - `/api/v1/public/domains/<slug>/content/?key=`
  - `/api/v1/public/domains/<slug>/projects/`
- Project scoping: `builder_slug` from branding → `Builder` →
  `MasterProject.builder` filter; hidden/featured IDs from theme;
  `Property` table cross-reference enriches rows; per-project
  `theme_config.domains[slug]` overrides.

## Admin flow

Workspace (`company-bahms`) `/domains/[slug]` edits `branding_draft` +
`DomainContent.body_draft`, validates via `theme_validation.py`, publishes →
`DomainThemeVersion` snapshot + cache invalidation.

## Frontend structure (per domain)

- `src/site/` — domain layer: api client (`X-Domain` header), env, components,
  services (auth/footer/property), enquiry submit (`domain` field).
- `src/middleware.ts` — redirects `/admin`, `/login` → `/`; SEO canonical
  rewrites for city/locality URLs.
- `next.config.ts` — `/api/*` rewrites to backend, legacy redirects,
  `output: "standalone"`.
- `AnalyticsTracker` — sends `domain: <slug>` with events.

## Deploy pattern

PM2 (`ecosystem.config.js`) + systemd unit + nginx vhost proxying to a
per-domain localhost port. Examples: `Domain/m3mindia/deploy/`,
`Domain/lodhagroup/deploy/`, `Domain/signature/` (ec2/nginx scripts).
