#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
source apps/site/.env.railway.local
if [[ -z "${POSTGRES_DB_URL:-}" || "$POSTGRES_DB_URL" == *'USER:PASSWORD@'* ]]; then
  echo "Set POSTGRES_DB_URL in apps/site/.env.railway.local to Railway's public database URL." >&2
  exit 1
fi
export POSTGRES_DB_URL
exec pnpm -F site "$@"
