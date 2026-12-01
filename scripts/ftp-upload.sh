#!/usr/bin/env bash
# Uploads the built dist/ to the FTP server over explicit FTPS (used by
# .github/workflows/deploy.yml). Files in dist/assets/ carry a content hash in
# their name, so they are uploaded only when the server lacks them; the pages
# and the other files at the root of dist/ are uploaded every time. Nothing on
# the server is deleted.
#
# Environment: FTP_SERVER, FTP_USERNAME, LFTP_PASSWORD (the FTP password),
# optional FTP_PORT (default 21) and FTP_SERVER_DIR (default /public_html/).
set -euo pipefail

: "${FTP_SERVER:?FTP_SERVER is not set}"
: "${FTP_USERNAME:?FTP_USERNAME is not set}"
: "${LFTP_PASSWORD:?LFTP_PASSWORD is not set}"

server=${FTP_SERVER#ftp://}
server=${server#ftps://}
server=${server%%/*}
port=${FTP_PORT:-21}
dir=${FTP_SERVER_DIR:-/public_html/}
dir=${dir%/}

if [ ! -f dist/index.html ] || [ ! -d dist/assets ]; then
  echo "dist/ is missing - run npm run build first." >&2
  exit 1
fi

# The server is reached by IP, so its certificate never matches the name;
# the certificate check is skipped but the connection stays encrypted.
lftp --env-password -u "$FTP_USERNAME" -p "$port" "$server" <<EOF
set cmd:fail-exit true
set ftp:ssl-force true
set ftp:ssl-protect-data true
set ssl:verify-certificate no
set net:timeout 30
set net:max-retries 3
set net:reconnect-interval-base 5
mirror --reverse --no-perms --ignore-time --parallel=3 --verbose dist/assets "$dir/assets"
mirror --reverse --no-perms --parallel=3 --verbose --exclude-glob assets/ dist "${dir:-/}"
bye
EOF
