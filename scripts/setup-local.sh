#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ ! -e apps/site/.env ]]; then
  cp apps/site/.env.example apps/site/.env
fi

pnpm install --frozen-lockfile
./scripts/start-local.sh --database-only
pnpm -F site exec prisma db push
SEED_IF_EMPTY=1 pnpm -F site db-seed
echo "Setup complete. Run ./scripts/start-local.sh to begin a development session."
