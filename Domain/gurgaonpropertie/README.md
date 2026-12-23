# GurgaonPropertie.com

Property discovery microsite for **Gurgaon (Gurugram)** — `https://gurgaonpropertie.com`.

## Stack

- Next.js 16 static export (`output: "export"`) → `frontend/out/`
- Tailwind CSS v4
- Data: Investors Avenue public API (`NEXT_PUBLIC_API_URL`), loaded at runtime
  - Listings: `GET /api/v1/public/search/?city=Gurugram`
  - Detail: `GET /api/v1/public/projects/<slug>/`
  - Enquiry: `POST /api/public/pre_inquiry/` (payload includes `source`/`domain` = `gurgaonpropertie`)

## Pages

`/`, `/projects/`, `/projects/[slug]/`, `/about/`, `/contact/`, `/privacy/`, `/disclaimer/`, `robots.txt`, `sitemap.xml`

## Develop

```bash
pnpm install
pnpm --filter gurgaonpropertie-frontend dev   # http://localhost:3019
pnpm --filter gurgaonpropertie-frontend build # produces out/
```

## Deploy

See `deploy/README.md` — static nginx hosting, no Node process.
