# gurgaonpropertie.com deploy

Static site — `frontend/out/` is served directly by nginx. No Node.js process.

## Files

- `nginx-gurgaonpropertie.conf` — nginx vhost template (HTTP; certbot adds TLS)

## Deploy

```bash
# from repo root
pnpm install
pnpm --filter gurgaonpropertie-frontend build

# upload frontend/out/ to /var/www/gurgaonpropertie on the server
rsync -avz --delete Domain/gurgaonpropertie/frontend/out/ user@server:/var/www/gurgaonpropertie/

# install nginx config + SSL (see comments in nginx-gurgaonpropertie.conf)
```

## Notes

- Listings load client-side from `https://api.investorsavenue.co.in` — the API
  must allow CORS from `https://gurgaonpropertie.com` for browser fetches and
  enquiry POSTs.
- `robots.txt` and `sitemap.xml` are generated at build time.
