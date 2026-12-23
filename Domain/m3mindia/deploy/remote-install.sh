#!/usr/bin/env bash
set -euo pipefail
cd /opt/domains/m3mindia

if ! command -v node >/dev/null 2>&1; then
  echo "Installing Node 20..."
  curl -fsSL https://nodejs.org/dist/v20.19.5/node-v20.19.5-linux-x64.tar.xz -o /tmp/node20.tar.xz
  sudo tar -xJf /tmp/node20.tar.xz -C /usr/local --strip-components=1
  rm -f /tmp/node20.tar.xz
fi
node -v

rm -rf app
tar -xzf m3m-app.tgz
test -f app/server.js

NODE_BIN="$(command -v node)"
sudo cp m3mindia.service /etc/systemd/system/m3mindia.service
sudo sed -i "s|/usr/bin/node|${NODE_BIN}|g" /etc/systemd/system/m3mindia.service
sudo systemctl daemon-reload
sudo systemctl enable m3mindia
sudo systemctl restart m3mindia
sleep 3
systemctl --no-pager status m3mindia | head -25 || true
curl -sS -o /dev/null -w "app_3050=%{http_code}\n" http://127.0.0.1:3050/ || true

sudo cp nginx-m3mindia.conf /etc/nginx/sites-available/m3mindia.properties
sudo ln -sf /etc/nginx/sites-available/m3mindia.properties /etc/nginx/sites-enabled/m3mindia.properties
sudo nginx -t
sudo systemctl reload nginx
curl -sS -o /dev/null -w "nginx_host=%{http_code}\n" -H "Host: m3mindia.properties" http://127.0.0.1/ || true

echo "M3M Install complete"
