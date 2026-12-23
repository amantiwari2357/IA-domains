# dwarkaexpresswaypropertie.com deploy

Static site — `frontend/out/` is served directly by nginx. No Node.js process.

## Files

- `nginx-dwarkaexpresswaypropertie.conf` — nginx vhost template (HTTP; certbot adds TLS)

## Deploy

```bash
# from repo root
pnpm install
pnpm --filter dwarkaexpresswaypropertie-frontend build

# upload frontend/out/ to /var/www/dwarkaexpresswaypropertie on the server
rsync -avz --delete Domain/dwarkaexpresswaypropertie/frontend/out/ user@server:/var/www/dwarkaexpresswaypropertie/

# install nginx config + SSL (see comments in nginx-dwarkaexpresswaypropertie.conf)
```

## Notes

- Listings are scoped to `corridor=Dwarka Expressway` in Gurugram and load
  client-side from `https://api.investorsavenue.co.in` — the API must allow
  CORS from `https://dwarkaexpresswaypropertie.com` for browser fetches and
  enquiry POSTs.
- `robots.txt` and `sitemap.xml` are generated at build time.
