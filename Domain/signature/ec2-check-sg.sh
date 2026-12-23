#!/bin/bash
set -e
sudo ufw status || true
sudo iptables -L INPUT -n | head -20 || true
TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600")
echo "TOKEN_LEN=${#TOKEN}"
MAC=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/network/interfaces/macs/ | head -1)
echo "MAC=$MAC"
echo -n "SG_IDS="
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" "http://169.254.169.254/latest/meta-data/network/interfaces/macs/${MAC}security-group-ids"
echo
echo -n "SG_NAMES="
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" "http://169.254.169.254/latest/meta-data/security-groups"
echo
ss -tlnp | grep ':80' || true
