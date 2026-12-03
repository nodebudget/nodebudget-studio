#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
STACKPILOT_DIR="$ROOT_DIR/../stackpilot"
# shellcheck source=../stackpilot/scripts/lib-ssh-target.sh
source "$STACKPILOT_DIR/scripts/lib-ssh-target.sh"
REMOTE="$(resolve_nodebudget_ssh_target "$STACKPILOT_DIR" || true)"
if [ -z "$REMOTE" ]; then
  echo "ERROR: Missing NODEBUDGET_SSH_TARGET in .local-private/deploy.env" >&2
  exit 1
fi

REMOTE_DIR="/var/www/studio"
RELEASES_DIR="/var/www/studio-releases"
RELEASE_TS="$(date +%Y%m%d-%H%M%S)"

cd "$ROOT_DIR"
npm run build
npm test

# Sync Nginx config first (isolated site, never touches stackpilot/nodebudget.dev)
scp -o ServerAliveInterval=15 -o ConnectTimeout=15 \
  "$ROOT_DIR/deploy/nginx-studio.conf" \
  "$REMOTE:/etc/nginx/sites-available/studio-nodebudget"

# Incremental atomic deploy via rsync + hardlink from previous release
ssh -o ServerAliveInterval=15 -o ConnectTimeout=15 "$REMOTE" "mkdir -p $RELEASES_DIR/$RELEASE_TS"
PREV_LINK_DEST="$(ssh -o ServerAliveInterval=15 -o ConnectTimeout=15 "$REMOTE" "if [ -L $REMOTE_DIR ]; then readlink -f $REMOTE_DIR; fi" || true)"
RSYNC_OPTS=(-az --delete -e "ssh -o ServerAliveInterval=15 -o ConnectTimeout=15")
if [ -n "$PREV_LINK_DEST" ]; then
  RSYNC_OPTS+=(--link-dest="$PREV_LINK_DEST")
fi
rsync "${RSYNC_OPTS[@]}" "$ROOT_DIR/dist/" "$REMOTE:$RELEASES_DIR/$RELEASE_TS/"

ssh -o ServerAliveInterval=15 -o ConnectTimeout=15 "$REMOTE" "
set -e
chmod -R a+rX $RELEASES_DIR/$RELEASE_TS
PREV=\"\"
if [ -L $REMOTE_DIR ]; then
  PREV=\"\$(readlink -f $REMOTE_DIR || true)\"
fi
ln -sfn $RELEASES_DIR/$RELEASE_TS ${REMOTE_DIR}.next
mv -Tf ${REMOTE_DIR}.next $REMOTE_DIR
ln -sfn /etc/nginx/sites-available/studio-nodebudget /etc/nginx/sites-enabled/studio-nodebudget
if ! nginx -t; then
  echo 'ERROR: nginx -t failed! Rolling back...' >&2
  if [ -n \"\$PREV\" ] && [ -d \"\$PREV\" ]; then
    ln -sfn \"\$PREV\" ${REMOTE_DIR}.rollback
    mv -Tf ${REMOTE_DIR}.rollback $REMOTE_DIR
  fi
  exit 1
fi
systemctl reload nginx
ls -1dt $RELEASES_DIR/* 2>/dev/null | tail -n +6 | xargs -r rm -rf
"

echo "Atomically deployed NodeBudget Studio ($RELEASE_TS) -> https://studio.nodebudget.dev"
