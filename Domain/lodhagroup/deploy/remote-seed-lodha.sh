#!/usr/bin/env bash
set -euo pipefail
sudo docker exec investorsavenue-backend-1 python manage.py shell <<'PY'
from apps.domains.models import ManagedDomain
print("slugs=", list(ManagedDomain.objects.values_list("slug", flat=True)))
obj, created = ManagedDomain.objects.update_or_create(
    slug="lodhagroup",
    defaults={
        "name": "Lodha Group",
        "hostname": "lodhagroupgurgaon.com",
        "status": ManagedDomain.Status.ACTIVE,
        "theme_notes": "Production Lodha domain FE lodhagroupgurgaon.com",
        "branding": {
            "accent": "#b8860b",
            "primary": "#1a1a2e",
            "builder_slug": "lodha",
            "font_display": "serif",
            "hero_style": "full-bleed",
        },
        "branding_draft": {
            "accent": "#b8860b",
            "primary": "#1a1a2e",
            "builder_slug": "lodha",
            "font_display": "serif",
            "hero_style": "full-bleed",
        },
    },
)
print("created=" if created else "updated=", obj.slug, obj.status)
PY
# Publish theme so public endpoint works
sudo docker exec investorsavenue-backend-1 python manage.py shell <<'PY'
from apps.domains.models import ManagedDomain
from apps.domains.theme_service import publish_domain_theme, invalidate_domain_theme_cache
d = ManagedDomain.objects.get(slug="lodhagroup")
if not d.branding_draft:
    d.branding_draft = d.branding or {}
    d.save(update_fields=["branding_draft"])
publish_domain_theme(d, note="prod seed publish")
invalidate_domain_theme_cache("lodhagroup")
print("published", d.theme_published_at)
PY
curl -sS -o /dev/null -w "theme=%{http_code}\n" http://127.0.0.1:8000/api/v1/public/domains/lodhagroup/theme/ || true
curl -sS -o /dev/null -w "projects=%{http_code}\n" http://127.0.0.1:8000/api/v1/public/domains/lodhagroup/projects/ || true
