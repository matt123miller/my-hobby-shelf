#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ ! -f apps/site/.env ]]; then
  echo "Run ./scripts/setup-local.sh to set up this clone first." >&2
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  docker desktop start --timeout 120
fi

docker compose -f apps/site/docker-compose.yml up -d --wait --wait-timeout 90

if [[ "${1:-}" != "--database-only" ]]; then
  echo "PostgreSQL is ready. From the repository root, start the site with:"
  echo "  pnpm -F site dev --hostname 127.0.0.1 --port 3000"
fi
