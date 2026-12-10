#!/bin/zsh
# Capture Retina de l'onglet de l'agent (titre « HCS-AGENT-CAPTURE ») sans redimensionner la fenêtre :
# activation AppleScript brève, capture de la fenêtre (CGWindowID 227), puis l'onglet actif de David est restauré
# et Claude repasse au premier plan.
# usage: cap.sh nom [nb_images] [pause_s]  -> brut/nom.png  ou  brut/nom-01.png … (rafale pour webp animé)
cd "$(dirname "$0")"
N=${2:-1}; P=${3:-0.15}
CMD=""
if [ "$N" = 1 ]; then CMD="sleep 2.5; screencapture -x -o -l${WID:-227} '$PWD/brut/$1.png'";
else for i in $(seq -w 1 $N); do CMD="$CMD screencapture -x -o -l${WID:-227} '$PWD/brut/$1-$i.png'; sleep $P;"; done; fi
osascript <<OSA
tell application "Google Chrome"
  set w to window 1
  set prev to active tab index of w
  set idx to 0
  repeat with t from 1 to count of tabs of w
    if title of tab t of w is "HCS-AGENT-CAPTURE" then set idx to t
  end repeat
  if idx is 0 then error "onglet agent introuvable"
  set active tab index of w to idx
  activate
end tell
delay 5
do shell script "$CMD"
tell application "Google Chrome" to set active tab index of window 1 to prev
tell application "Claude" to activate
OSA
ls brut | grep "^$1" | head -3
