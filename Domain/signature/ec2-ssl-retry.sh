#!/bin/bash
set -e
IP="15.207.100.163"
echo "=== DNS @8.8.8.8 ==="
for d in \
  signatureglobalfarrukhnagar.in www.signatureglobalfarrukhnagar.in \
  signatureglobalfarmhouse.com www.signatureglobalfarmhouse.com \
  farmhouseland.in www.farmhouseland.in \
  signatureglobalplots.com www.signatureglobalplots.com
do
  echo -n "$d -> "
  dig +short A "$d" @8.8.8.8 | tr '\n' ' '
  echo
done

issue() {
  local apex="$1"
  shift
  echo "=== CERTBOT $apex $* ==="
  if sudo certbot --nginx --non-interactive --agree-tos --register-unsafely-without-email --redirect -d "$apex" "$@"; then
    echo "OK $apex"
  else
    echo "FAIL $apex"
  fi
}

# Prefer apex+www when both point here; else apex-only
try_domain() {
  local apex="$1"
  local www="www.$apex"
  local apex_ip www_ip
  apex_ip=$(dig +short A "$apex" @8.8.8.8 | tail -n1)
  www_ip=$(dig +short A "$www" @8.8.8.8 | tail -n1)
  if [ "$apex_ip" != "$IP" ]; then
    echo "SKIP $apex (apex=$apex_ip)"
    return 0
  fi
  if [ "$www_ip" = "$IP" ]; then
    issue "$apex" -d "$www"
  else
    echo "NOTE $www still $www_ip — cert apex only"
    issue "$apex"
  fi
}

try_domain signatureglobalfarrukhnagar.in
try_domain signatureglobalfarmhouse.com
try_domain farmhouseland.in
try_domain signatureglobalplots.com

sudo nginx -t && sudo systemctl reload nginx
echo DONE
sudo certbot certificates 2>/dev/null | sed -n '1,80p'
