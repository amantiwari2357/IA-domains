#!/bin/bash
set -e
sudo cp /tmp/signature-sites.conf /etc/nginx/sites-available/signature-sites
sudo nginx -t
sudo systemctl reload nginx

# Install certbot if needed
if ! command -v certbot >/dev/null 2>&1; then
  sudo DEBIAN_FRONTEND=noninteractive apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq certbot python3-certbot-nginx
fi

# Issue certs only for domains that already point here
IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 || echo "15.207.100.163")
# IMDSv2
TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600" || true)
if [ -n "$TOKEN" ]; then
  IP=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/public-ipv4)
fi
echo "PUBLIC_IP=$IP"

ready_args=()
for pair in \
  "farmhouseland.in:www.farmhouseland.in" \
  "signatureglobalfarrukhnagar.in:www.signatureglobalfarrukhnagar.in" \
  "signatureglobalfarmhouse.com:www.signatureglobalfarmhouse.com" \
  "signatureglobalplots.com:www.signatureglobalplots.com"
do
  apex="${pair%%:*}"
  www="${pair##*:}"
  apex_ip=$(getent ahostsv4 "$apex" 2>/dev/null | awk '{print $1; exit}')
  echo "DNS $apex -> ${apex_ip:-NONE}"
  if [ "$apex_ip" = "$IP" ] || [ "$apex_ip" = "15.207.100.163" ]; then
    ready_args+=("-d" "$apex" "-d" "$www")
  else
    echo "SKIP $apex (not pointing to this server)"
  fi
done

if [ ${#ready_args[@]} -eq 0 ]; then
  echo "NO_DOMAINS_READY"
  exit 2
fi

echo "CERTBOT domains: ${ready_args[*]}"
sudo certbot --nginx --non-interactive --agree-tos --register-unsafely-without-email --redirect "${ready_args[@]}"
sudo nginx -t
sudo systemctl reload nginx
echo SSL_DONE
