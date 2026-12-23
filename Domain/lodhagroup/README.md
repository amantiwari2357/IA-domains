# Lodha Group

Public Next.js theme for managed domain `lodhagroup`.

- Local: `http://localhost:3013`
- Production host: multi-domain EC2 `15.207.100.163`
- Public URL: `https://lodhagroupgurgaon.com`
- Domain slug / `X-Domain`: `lodhagroup`
- Builder slug: `lodha`
- API: `https://api.investorsavenue.co.in` (main EC2 `13.233.133.108`)
- Admin: Workspace → `/domains/lodhagroup`

## Production deploy (multi-domain EC2 `15.207.100.163`)

**DNS + SSL (done):**

- `lodhagroupgurgaon.com` A → `15.207.100.163`
- `www.lodhagroupgurgaon.com` CNAME → `lodhagroupgurgaon.com`
- Let's Encrypt via certbot (auto-renew enabled); expires ~2027-01-06
- Live: `https://lodhagroupgurgaon.com` / `https://www.lodhagroupgurgaon.com` → 200

**What is already live on multi-domain:**

- App: systemd `lodhagroup.service` → `127.0.0.1:3013`
- Files: `/opt/domains/lodhagroup/app`
- Nginx site: `/etc/nginx/sites-enabled/lodhagroupgurgaon.com` (additive; `signature-sites` untouched)

**Rebuild / redeploy from Windows (local Docker build → tarball):**

```powershell
cd Domain/lodhagroup/frontend
docker build -t lodhagroup-frontend:prod `
  --build-arg NEXT_PUBLIC_API_URL=https://api.investorsavenue.co.in/api `
  --build-arg NEXT_PUBLIC_DOMAIN_SLUG=lodhagroup `
  --build-arg NEXT_PUBLIC_APP_URL=https://lodhagroupgurgaon.com .
# export standalone, tar, scp, then on host:
# tar -xzf lodha-app.tgz && sudo systemctl restart lodhagroup
```

Note: host is ~1GB RAM / currently 8GB root disk — Node standalone is used (not Docker on that instance). Grow EBS to 30GB and `growpart`/`resize2fs` when the volume increase is attached.

## Main EC2 CORS (API host only)

Already applied on prod `backend.env` + `investorsavenue-backend-1` restart:

- `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` include `https://lodhagroupgurgaon.com` and `www`.

## Production notes (main EC2)

- Backend / frontend / workspace redeployed with domains app; `seed_domains` run (lodhagroup active).
- Main root filesystem grown to ~28G usable after `growpart` + `resize2fs`.
- Public: `https://api.investorsavenue.co.in/api/v1/public/domains/lodhagroup/theme/` → 200.
- Workspace: `/domains/lodhagroup` → themes → customize → publish for live FE branding.
