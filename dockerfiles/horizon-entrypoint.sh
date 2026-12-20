#!/bin/sh

echo "🛠️ Corrigindo permissões das pastas storage e bootstrap/cache..."

chown -R laravel:laravel /var/www/html/storage /var/www/html/bootstrap/cache
chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache

echo "✅ Permissões corrigidas. Iniciando o Laravel Horizon..."
exec su laravel -s /bin/sh -c "cd /var/www/html && php artisan horizon"
#exec php artisan horizon