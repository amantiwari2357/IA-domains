import os
import shutil
import tarfile

base = r'd:\Web\Aman(Workspace)\investoravenue\Domain\elangroup\frontend'
standalone_dir = os.path.join(base, '.next', 'standalone', 'Domain', 'elangroup', 'frontend')

# 1. Copy public
public_src = os.path.join(base, 'public')
public_dst = os.path.join(standalone_dir, 'public')
if os.path.exists(public_dst):
    shutil.rmtree(public_dst)
shutil.copytree(public_src, public_dst)
print("Copied public/ ->", public_dst)

# 2. Copy .next/static
static_src = os.path.join(base, '.next', 'static')
static_dst = os.path.join(standalone_dir, '.next', 'static')
if os.path.exists(static_dst):
    shutil.rmtree(static_dst)
shutil.copytree(static_src, static_dst)
print("Copied .next/static ->", static_dst)

# 3. Copy .env.production
env_src = os.path.join(base, '.env.production')
env_dst = os.path.join(standalone_dir, '.env.production')
shutil.copy2(env_src, env_dst)
shutil.copy2(env_src, os.path.join(standalone_dir, '.env.local'))
print("Copied .env.production")

# 4. Create tar.gz archive
tar_path = os.path.join(base, 'elan-standalone.tar.gz')
with tarfile.open(tar_path, 'w:gz') as tar:
    for item in os.listdir(standalone_dir):
        item_path = os.path.join(standalone_dir, item)
        tar.add(item_path, arcname=item)

size_mb = os.path.getsize(tar_path) / (1024 * 1024)
print(f"Created archive: {tar_path} ({size_mb:.2f} MB)")
