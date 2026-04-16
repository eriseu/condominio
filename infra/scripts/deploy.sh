#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/www/wwwroot/condominio"

cd "$APP_DIR"

git pull origin main
npm install
npm run build

npm run prisma:generate --workspace backend
npm run prisma:migrate --workspace backend

pm2 startOrReload infra/pm2/ecosystem.config.cjs
pm2 save
