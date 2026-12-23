# DwarkaExpresswayPropertie.com

Property discovery microsite for the **Dwarka Expressway corridor, Gurugram** —
`https://dwarkaexpresswaypropertie.com`.

## Stack

- Next.js 16 static export (`output: "export"`) → `frontend/out/`
- Tailwind CSS v4
- Data: Investors Avenue public API (`NEXT_PUBLIC_API_URL`), loaded at runtime
  - Listings: `GET /api/v1/public/search/?city=Gurugram&corridor=Dwarka Expressway`
    (client additionally keeps only `corridor_slug = gurugram-dwarka-expressway`)
  - Detail: `GET /api/v1/public/projects/<slug>/`
  - Enquiry: `POST /api/public/pre_inquiry/` (payload includes `source`/`domain` = `dwarkaexpresswaypropertie`)

## Pages

`/`, `/projects/`, `/projects/[slug]/`, `/about/`, `/contact/`, `/privacy/`, `/disclaimer/`, `robots.txt`, `sitemap.xml`

## Develop

```bash
pnpm install
pnpm --filter dwarkaexpresswaypropertie-frontend dev   # http://localhost:3020
pnpm --filter dwarkaexpresswaypropertie-frontend build # produces out/
```

## Deploy

See `deploy/README.md` — static nginx hosting, no Node process.
