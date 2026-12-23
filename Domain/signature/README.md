# Domain sites

Public themes for managed domains live here (`m3mindia`, `elangroup`, `signatureglobal`, `lodhagroup`, `signature*`).

This folder lives under `investoravenue/Domain/` (nested git remotes for each domain repo).

## Backend (single source)

Domain site backends were removed. Domain admin + APIs live in Investors Avenue:

`D:\Web\Aman(Workspace)\investoravenue\investorsavenue\backend`

- Domain registry / content: Django app `apps/domains` → `/api/v1/domains/`
- Enquiries: same as Investors Avenue → `InquiryFormResponse` via `/api/public/pre_inquiry/`
  - Domain frontends send `X-Domain: <slug>` (or `domain` in body)
  - Workspace Multi Domain Management lists leads filtered by that slug
- Domain property / footer / profile admin UI: `investoravenue/workspace` → `/domains/[slug]/...`

## Frontends only

Each domain repo’s `frontend/` keeps its public theme/CSS. Point env at the shared IA API:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_DOMAIN_SLUG=m3mindia   # or elangroup
```

Do not add per-domain SQL, Docker, or Django backends here.
