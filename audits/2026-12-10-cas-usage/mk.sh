#!/bin/zsh
# mk.sh brut.png sortie.webp w:h:x:y [largeur_max=1600] [qualité=82] — recadre + webp
in=$1; out=$2; crop=$3; w=${4:-1600}; q=${5:-82}
T=$(mktemp -d)/c.png
ffmpeg -loglevel error -y -i "$in" -vf "crop=$crop,scale='min($w,iw)':-2:flags=lanczos" "$T"
cwebp -quiet -q $q -m 6 "$T" -o "$out" && echo "$(stat -f %z "$out") $out"
