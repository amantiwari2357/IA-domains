# IA-domains

All Investors Avenue public property websites plus their shared frontend
packages. Builder-domain apps are standalone Next.js apps scoped to a builder
via a domain slug; the two property portals (`gurgaonpropertie`,
`dwarkaexpresswaypropertie`) are static-export microsites that read live
listings from the Investors Avenue public API.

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
│   ├── oberoirealitygurgaon/frontend/      # Oberoi Realty Gurgaon (static export)
│   ├── elanjwmarriottresidence/frontend/   # Elan JW Marriott Residence
│   ├── m3mbillionaireblock/frontend/       # M3M Billionaire Block
│   ├── gurgaonpropertie/                   # gurgaonpropertie.com — Gurgaon portal (static export)
│   │   ├── frontend/
│   │   └── deploy/                         # nginx static vhost
│   ├── dwarkaexpresswaypropertie/          # dwarkaexpresswaypropertie.com — Dwarka Expressway portal (static export)
│   │   ├── frontend/
│   │   └── deploy/                         # nginx static vhost
│   ├── signature1..signature5/             # Legacy static HTML signature sites
│   └── signature/                          # nginx/ec2 deploy scripts for signature sites
├── packages/
│   ├── frontend-core/                      # @investoravenue/frontend-core
│   ├── frontend-runtime/                   # @investoravenue/frontend-runtime (source recovered from sourcemaps)
│   ├── theme-catalog/                      # @investoravenue/theme-catalog (source recovered)
│   └── theme-types/                        # @investoravenue/theme-types
├── pnpm-workspace.yaml                     # pnpm workspace: packages/* + Domain/*/frontend
├── pnpm-lock.yaml                          # single reproducible lockfile
├── scripts/                                # Repo-level helper scripts
├── docs/                                   # Architecture & onboarding docs
└── README.md
```

## How a builder domain site works

1. Each `Domain/<slug>/frontend` is a full Next.js app (`output: "standalone"`).
2. `.env.production` sets `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_APP_URL` and
   `DOMAIN_SLUG` / `NEXT_PUBLIC_DOMAIN_SLUG` — the slug identifies the tenant.
3. API calls go to `/api/*` which `next.config.ts` rewrites to the Django
   backend; requests carry an `X-Domain: <slug>` header.
4. Backend (`inestoravenue` repo, `apps/domains`) resolves the slug to a
   `ManagedDomain` row and serves published theme/content plus
   builder-scoped projects:
   - `GET /api/v1/public/domains/<slug>/theme/`
   - `GET /api/v1/public/domains/<slug>/content/`
   - `GET /api/v1/public/domains/<slug>/projects/`
5. Draft branding is edited in the Workspace admin (`company-bahms` repo,
   `/domains/[slug]`) and only published themes are served publicly.

## Property portals (static export)

`gurgaonpropertie` and `dwarkaexpresswaypropertie` are different: they are
`output: "export"` microsites served as static files by nginx (see each
`deploy/` folder). They do **not** use the `/api/v1/public/domains/<slug>/`
endpoints — those slugs are not registered tenants. Instead they call the
public search/detail/enquiry APIs directly at runtime:

- Listings: `GET /api/v1/public/search/?city=Gurugram` (+ `&corridor=Dwarka Expressway` for the corridor site)
- Detail: `GET /api/v1/public/projects/<slug>/`
- Enquiry: `POST /api/public/pre_inquiry/` with `source`/`domain` set to the site slug

## Shared packages

`@investoravenue/*` packages live in `packages/` and are consumed via the
`workspace:*` protocol. `pnpm-workspace.yaml` links them automatically —
no manual symlinks needed.

## Local development

```bash
pnpm install                 # once, at repo root — installs all workspaces

pnpm --filter signatureglobal-frontend dev      # builder sites (ports vary per app)
pnpm --filter gurgaonpropertie-frontend dev     # http://localhost:3019
pnpm --filter dwarkaexpresswaypropertie-frontend dev  # http://localhost:3020

pnpm --filter <name>-frontend build             # builder sites → .next/standalone
pnpm --filter gurgaonpropertie-frontend build   # portals → out/ (static export)
```

## Deployment

- Builder sites: per-domain PM2 + nginx vhost (see `Domain/m3mindia/deploy/`,
  `Domain/lodhagroup/deploy/`, `Domain/signature/`).
- Property portals + oberoirealitygurgaon: static nginx vhosts serving `out/`
  (see each `deploy/` folder).

## Related repositories

- `inestoravenue` — Django backend + main public frontend
- `company-bahms` — Workspace admin (domain/theme management UI)
