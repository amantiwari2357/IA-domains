# IA-domains

All Investors Avenue builder-domain public websites plus their shared frontend
packages. Each domain is a standalone Next.js app that talks to the single
Investors Avenue Django backend (`api.investorsavenue.co.in`) and is scoped to
its builder via a domain slug.

## Repository layout

```
IA-domains/
├── Domain/
│   ├── m3mindia/frontend/                  # M3M India — template site
│   ├── signatureglobal/frontend/           # Signature Global
│   ├── lodhagroup/frontend/                # Lodha Group
│   ├── prestigegroup/frontend/             # Prestige Group
│   ├── elangroup/frontend/                 # Elan Group
│   ├── hoabl/frontend/                     # HOA-bL
│   ├── oberoirealitygurgaon/frontend/      # Oberoi Realty Gurgaon
│   ├── elanjwmarriottresidence/frontend/   # Elan JW Marriott Residence
│   ├── m3mbillionaireblock/frontend/       # M3M Billionaire Block
│   ├── signature1..signature5/             # Legacy static HTML signature sites
│   ├── signature/                          # Deploy scripts + legacy signatureglobal copy
│   └── (signatureglobal also lives at Domain/signatureglobal — the newer app)
├── packages/
│   ├── frontend-core/                      # @investoravenue/frontend-core (recovered source)
│   ├── frontend-runtime/                   # @investoravenue/frontend-runtime — STUB, source missing
│   ├── theme-catalog/                      # @investoravenue/theme-catalog — STUB, source missing
│   └── theme-types/                        # @investoravenue/theme-types (recovered source)
├── scripts/                                # Repo-level helper scripts
├── docs/                                   # Architecture & onboarding docs
└── README.md
```

## How a domain site works

1. Each `Domain/<slug>/frontend` is a full Next.js app (`output: "standalone"`).
2. `.env.production` sets `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_APP_URL` and
   `DOMAIN_SLUG` / `NEXT_PUBLIC_DOMAIN_SLUG` — the slug identifies the tenant.
3. API calls go to `/api/*` which `next.config.ts` rewrites to the Django
   backend; requests carry an `X-Domain: <slug>` header.
4. Backend (`investorsavenue` repo, `apps/domains`) resolves the slug to a
   `ManagedDomain` row and serves published theme/content plus
   builder-scoped projects:
   - `GET /api/v1/public/domains/<slug>/theme/`
   - `GET /api/v1/public/domains/<slug>/content/`
   - `GET /api/v1/public/domains/<slug>/projects/`
5. Draft branding is edited in the Workspace admin (`company-bahms` repo,
   `/domains/[slug]`) and only published themes are served publicly.

## Shared packages

`@investoravenue/*` packages are consumed via `workspace:*` protocol. A pnpm
workspace root (or equivalent) must link `packages/*` so each frontend
resolves them.

> ⚠️ `frontend-runtime` and `theme-catalog` sources were missing at upload time
> and are stubs — see `packages/*/README.md`. Frontends that import
> `DomainRuntimeProvider`, `PageRenderer`, `getCatalogThemeById` cannot build
> until the real sources are restored.

## Local development

```bash
cd Domain/<slug>/frontend
npm install        # requires workspace linking for @investoravenue/* deps
npm run dev        # port defined per app (e.g. signatureglobal → 3012)
```

## Deployment

Per-domain PM2 + nginx vhost pattern (see `Domain/m3mindia/deploy/`,
`Domain/lodhagroup/deploy/`, `Domain/signature/`). Each domain runs its own
`next start` port behind nginx on its public hostname.

## Related repositories

- `inestoravenue` — Django backend + main public frontend
- `company-bahms` — Workspace admin (domain/theme management UI)
