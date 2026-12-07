#!/usr/bin/env bash
# Körs på VPS:en av GitHub Actions efter att server/ kopierats till /opt/quiz-api.
# Idempotent: kan köras om och om igen. Testat mål: Ubuntu 22.04/24.04 och Debian 12.
set -euo pipefail

APP_DIR=/opt/quiz-api
DATA_DIR=/var/lib/quiz-api
ORIGINS="${ALLOWED_ORIGINS:-}"
SITE_DIR=/var/www/quiz
SITE_TGZ=/tmp/quiz-site.tgz

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates gnupg

# Node 18 eller nyare (Ubuntu 22.04 levererar bara en mycket gammal version)
NODE_MAJOR=0
command -v node >/dev/null 2>&1 && NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 18 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y -qq nodejs
fi

# Caddy från projektets egen paketkälla
if ! command -v caddy >/dev/null 2>&1; then
  curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt >/etc/apt/sources.list.d/caddy-stable.list
  apt-get update -qq
  apt-get install -y -qq caddy
fi

# Hostnamn med giltigt certifikat utan egen domän: 1-2-3-4.sslip.io (eller DOMAIN från Actions)
if [ -n "${DOMAIN:-}" ]; then
  HOSTNAME_FQDN="$DOMAIN"
else
  IP="${PUBLIC_IP:-$(curl -fsS -4 https://api.ipify.org || hostname -I | awk '{print $1}')}"
  HOSTNAME_FQDN="$(echo "$IP" | tr . -).sslip.io"
fi

id quizapi >/dev/null 2>&1 || useradd --system --home "$DATA_DIR" --shell /usr/sbin/nologin quizapi
mkdir -p "$DATA_DIR"
chown -R quizapi:quizapi "$DATA_DIR"
chmod 750 "$DATA_DIR"

cat >/etc/systemd/system/quiz-api.service <<UNIT
[Unit]
Description=Quiz API
After=network.target

[Service]
User=quizapi
Environment=PORT=3000
Environment=HOST=127.0.0.1
Environment=DATA_FILE=$DATA_DIR/attempts.jsonl
Environment=ALLOWED_ORIGINS=$ORIGINS
ExecStart=/usr/bin/node $APP_DIR/server.js
Restart=always
RestartSec=2
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=$DATA_DIR
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT

# Sajten (HTML/JS) läggs ut från /tmp/quiz-site.tgz om den finns. Hela mappen byts ut på en gång.
if [ -f "$SITE_TGZ" ]; then
  rm -rf "$SITE_DIR.new" "$SITE_DIR.old"
  mkdir -p "$SITE_DIR.new"
  tar -xzf "$SITE_TGZ" -C "$SITE_DIR.new"
  chmod -R a+rX "$SITE_DIR.new"
  [ -d "$SITE_DIR" ] && mv "$SITE_DIR" "$SITE_DIR.old"
  mv "$SITE_DIR.new" "$SITE_DIR"
  rm -rf "$SITE_DIR.old" "$SITE_TGZ"
fi
mkdir -p "$SITE_DIR"

cat >/etc/caddy/Caddyfile <<CADDY
$HOSTNAME_FQDN {
    encode gzip

    handle /api/* {
        reverse_proxy 127.0.0.1:3000
    }
    handle /health {
        reverse_proxy 127.0.0.1:3000
    }
    handle {
        root * $SITE_DIR
        header Cache-Control "no-cache"
        file_server
    }
}
CADDY
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile

systemctl daemon-reload
systemctl enable --now quiz-api >/dev/null 2>&1
systemctl restart quiz-api
systemctl enable --now caddy >/dev/null 2>&1
systemctl reload caddy || systemctl restart caddy

# Vänta på att API:et svarar lokalt
for i in $(seq 1 15); do
  if curl -fsS http://127.0.0.1:3000/health >/dev/null 2>&1; then
    echo "API ok. Adress: https://$HOSTNAME_FQDN"
    exit 0
  fi
  sleep 1
done
echo "API svarade inte inom 15 s" >&2
journalctl -u quiz-api --no-pager -n 30 >&2 || true
exit 1
