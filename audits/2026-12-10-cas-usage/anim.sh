#!/bin/zsh
# anim.sh sortie.webp crop(w:h:x:y) largeur_max durée_ms image1.png image2.png …
# Recadre chaque image brute, redimensionne, puis assemble un webp animé en boucle.
out=$1; crop=$2; wmax=$3; dur=$4; shift 4
T=$(mktemp -d); i=0; args=()
for f in "$@"; do i=$((i+1)); ffmpeg -loglevel error -y -i "$f" -vf "crop=$crop,scale='min($wmax,iw)':-2:flags=lanczos" "$T/f$i.png"; args+=(-d $dur -lossy -q 80 "$T/f$i.png"); done
img2webp -loop 0 -m 6 "${args[@]}" -o "$out" 2>/dev/null && ls -la "$out" | awk '{print $5, $9}'
