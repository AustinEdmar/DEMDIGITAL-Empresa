#!/bin/bash
set -e

domains=(demdigital.ao www.demdigital.ao api.demdigital.ao)
email="contacto@demdigital.ao"   # <- altera
staging=0                        # 1 para testar sem gastar limites do Let's Encrypt
data_path="./certbot"
main_domain="${domains[0]}"

if [ -d "$data_path/conf/live/$main_domain" ]; then
  read -p "Já existe certificado para $main_domain. Substituir? (y/N) " decision
  [ "$decision" != "y" ] && [ "$decision" != "Y" ] && exit 0
fi

echo "### A criar certificado temporário..."
mkdir -p "$data_path/conf/live/$main_domain" "$data_path/www"
docker compose run --rm --entrypoint "\
  openssl req -x509 -nodes -newkey rsa:2048 -days 1 \
    -keyout /etc/letsencrypt/live/$main_domain/privkey.pem \
    -out /etc/letsencrypt/live/$main_domain/fullchain.pem \
    -subj '/CN=localhost'" certbot

echo "### A iniciar o nginx..."
docker compose up -d --build app

echo "### A remover certificado temporário..."
docker compose run --rm --entrypoint "\
  rm -Rf /etc/letsencrypt/live/$main_domain && \
  rm -Rf /etc/letsencrypt/archive/$main_domain && \
  rm -Rf /etc/letsencrypt/renewal/$main_domain.conf" certbot

echo "### A pedir certificado real ao Let's Encrypt..."
domain_args=""
for d in "${domains[@]}"; do domain_args="$domain_args -d $d"; done
staging_arg=""
[ $staging != "0" ] && staging_arg="--staging"

docker compose run --rm --entrypoint "\
  certbot certonly --webroot -w /var/www/certbot \
    $staging_arg \
    --email $email \
    $domain_args \
    --rsa-key-size 4096 \
    --agree-tos --no-eff-email --force-renewal" certbot

echo "### A recarregar o nginx..."
docker compose exec app nginx -s reload

echo "### A iniciar o serviço de renovação..."
docker compose up -d certbot