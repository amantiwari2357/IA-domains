import sys, os
sys.path.insert(0, "d:/Web/Aman(Workspace)/investoravenue/investorsavenue/backend")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.local")
import django
django.setup()

from apps.projects.models import MasterProject

p = MasterProject.objects.filter(slug__icontains="sarvam").first()
if not p:
    p = MasterProject.objects.filter(name__icontains="sarvam").first()

print("Found project:", p.name if p else None, "Slug:", p.slug if p else None)
if p:
    for f in p._meta.get_fields():
        if f.is_relation and f.auto_created and not f.concrete:
            try:
                rel = getattr(p, f.get_accessor_name()).all()
                count = rel.count()
                if count > 0:
                    print("Relation:", f.get_accessor_name(), "Count:", count)
                    for item in rel[:5]:
                        img_val = getattr(item, 'image', None) or getattr(item, 'file', None)
                        print("   -", getattr(item, 'id', None), str(img_val), getattr(item, 'caption', None))
            except Exception as e:
                pass
