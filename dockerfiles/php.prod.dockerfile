FROM php:8.4-fpm

ARG UID=1000
ARG GID=1000

RUN apt-get update && apt-get install -y --no-install-recommends \
    git curl zip unzip \
    libpng-dev libonig-dev libxml2-dev libpq-dev \
    && docker-php-ext-install pdo pdo_pgsql pgsql mbstring exif pcntl bcmath gd opcache \
    && pecl install redis && docker-php-ext-enable redis \
    && apt-get clean && rm -rf /var/lib/apt/lists/* /tmp/pear

RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini" \
    && { \
    echo "upload_max_filesize = 5M"; \
    echo "post_max_size = 5M"; \
    echo "memory_limit = 256M"; \
    echo "opcache.enable = 1"; \
    echo "opcache.validate_timestamps = 0"; \
    echo "opcache.memory_consumption = 128"; \
    echo "opcache.max_accelerated_files = 20000"; \
    } > "$PHP_INI_DIR/conf.d/zz-app.ini"

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

RUN groupadd -g ${GID} laravel \
    && useradd -u ${UID} -g laravel -m -s /bin/bash laravel \
    && mkdir -p /var/www/html \
    && chown laravel:laravel /var/www/html

WORKDIR /var/www/html
USER laravel
ENV COMPOSER_CACHE_DIR=/dev/null

# 1) dependências (camada em cache enquanto composer.lock não mudar)
COPY --chown=laravel:laravel src/composer.json src/composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction

# 2) código da aplicação
COPY --chown=laravel:laravel src/ ./
RUN composer dump-autoload --no-dev --optimize --no-scripts \
    && mkdir -p storage/app/public storage/framework/cache/data storage/framework/sessions \
    storage/framework/views storage/logs bootstrap/cache \
    && chmod -R ug+rwX storage bootstrap/cache

COPY --chmod=755 dockerfiles/entrypoint.prod.sh /usr/local/bin/docker-entrypoint.sh

EXPOSE 9000
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["php-fpm"]