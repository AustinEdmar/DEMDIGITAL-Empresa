#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
COMPOSE="docker compose -f compose.prod.yml"

echo "==> [1/6] Build das imagens"
$COMPOSE build

echo "==> [2/6] Base (postgres, redis, php)"
$COMPOSE up -d --wait postgres redis php

echo "==> [3/6] Composer"
$COMPOSE exec -T -e COMPOSER_HOME=/tmp/composer php \
  composer install --no-dev --optimize-autoloader --no-interaction

echo "==> [4/6] Migrations e caches"
$COMPOSE exec -T php php artisan migrate --force
$COMPOSE exec -T php php artisan optimize

echo "==> [5/6] Subir tudo"
$COMPOSE up -d --remove-orphans
$COMPOSE restart horizon reverb

echo "==> [6/6] Limpeza"
docker image prune -f
$COMPOSE ps