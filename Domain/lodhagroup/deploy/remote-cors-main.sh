#!/usr/bin/env bash
set -euo pipefail
ENV_FILE="/opt/investorsavenue/backend.env"
ORIGIN_A="https://lodhagroupgurgaon.com"
ORIGIN_B="https://www.lodhagroupgurgaon.com"

append_origin() {
  local key="$1"
  if ! grep -qE "^${key}=" "$ENV_FILE"; then
    echo "${key}=${ORIGIN_A},${ORIGIN_B}" | sudo tee -a "$ENV_FILE" >/dev/null
    echo "Added ${key}"
    return
  fi
  if grep -E "^${key}=" "$ENV_FILE" | grep -q "lodhagroupgurgaon.com"; then
    echo "${key} already includes Lodha"
    return
  fi
  sudo sed -i "s|^${key}=\(.*\)|${key}=\1,${ORIGIN_A},${ORIGIN_B}|" "$ENV_FILE"
  echo "Updated ${key}"
}

append_origin CORS_ALLOWED_ORIGINS
append_origin CSRF_TRUSTED_ORIGINS
grep -E '^(CORS_ALLOWED_ORIGINS|CSRF_TRUSTED_ORIGINS)=' "$ENV_FILE" | sed 's/=.*/=.../' 
sudo docker restart investorsavenue-backend-1
sleep 4
sudo docker ps --filter name=investorsavenue-backend-1 --format '{{.Names}} {{.Status}}'
curl -sS -o /dev/null -w "api_health=%{http_code}\n" http://127.0.0.1:8000/health/ || true
