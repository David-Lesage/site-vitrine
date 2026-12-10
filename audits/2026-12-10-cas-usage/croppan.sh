#!/bin/zsh
# croppan.sh brut.png sortie.webp ih x y w [largeur=1100]
# Recadre autour du handpan à partir du rectangle du SVG (px CSS) relevé au moment de la capture (innerHeight ih),
# pour que les 5 images Chaos/Logique aient exactement le même cadrage (fondu enchaîné).
in=$1; out=$2; ih=$3; x=$4; y=$5; w=$6; L=${7:-1100}
W=$(( w*16/10 )); top=$(( 1860 - ih*16/10 ))
x0=$(( x*16/10 - W*35/100 )); y0=$(( top + y*16/10 - W*4/100 )); cw=$(( W*170/100 )); ch=$(( W*104/100 ))
T=$(mktemp -d)/c.png; ffmpeg -loglevel error -y -i "$in" -vf "crop=$cw:$ch:$x0:$y0,scale=$L:$(( L*104/170 )):flags=lanczos" "$T" && cwebp -quiet -q 82 -m 6 "$T" -o "$out" && echo "$(stat -f %z "$out") $out"
