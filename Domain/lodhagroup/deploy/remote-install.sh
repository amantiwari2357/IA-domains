#!/usr/bin/env bash
set -euo pipefail
cd /opt/domains/lodhagroup

if ! command -v node >/dev/null 2>&1; then
  echo "Installing Node 20..."
  curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.xz -o /tmp/node20.tar.xz
  sudo tar -xJf /tmp/node20.tar.xz -C /usr/local --strip-components=1
  rm -f /tmp/node20.tar.xz
fi
node -v
npm -v

rm -rf app
tar -xzf lodha-app.tgz
test -f app/server.js

NODE_BIN="$(command -v node)"
sudo cp lodhagroup.service /etc/systemd/system/lodhagroup.service
sudo sed -i "s|/usr/bin/node|${NODE_BIN}|g" /etc/systemd/system/lodhagroup.service
sudo systemctl daemon-reload
sudo systemctl enable lodhagroup
sudo systemctl restart lodhagroup
sleep 3
systemctl --no-pager status lodhagroup | head -25 || true
curl -sS -o /dev/null -w "app_3013=%{http_code}\n" http://127.0.0.1:3013/ || true

sudo cp nginx-lodhagroupgurgaon.conf /etc/nginx/sites-available/lodhagroupgurgaon.com
sudo ln -sf /etc/nginx/sites-available/lodhagroupgurgaon.com /etc/nginx/sites-enabled/lodhagroupgurgaon.com
ls -la /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
curl -sS -o /dev/null -w "nginx_host=%{http_code}\n" -H "Host: lodhagroupgurgaon.com" http://127.0.0.1/ || true

echo "Install complete"
