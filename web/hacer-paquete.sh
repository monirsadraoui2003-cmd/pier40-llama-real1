#!/bin/sh
# Prepara la carpeta que se sube a un hosting propio: la web en la raíz y el juego en juego/
# Uso: sh web/hacer-paquete.sh carpeta-de-salida
set -e
R=$(cd "$(dirname "$0")/.." && pwd); O=${1:?di la carpeta de salida}
[ -e "$O" ] && { echo "$O ya existe"; exit 1; }
mkdir -p "$O/juego"
cp -r "$R/web/." "$O/"; rm "$O/hacer-paquete.sh"
cd "$R"; cp -r *.js *.webp *.png index.html manifest.webmanifest LICENCIAS-TERCEROS.txt pj son "$O/juego/"
sed -i "s#juego:'../'#juego:'juego/'#" "$O/config.js"
