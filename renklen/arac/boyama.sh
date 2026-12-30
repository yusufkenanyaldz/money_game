#!/usr/bin/env bash
# Boyama videosu, baştan sona: bash arac/boyama.sh <hayvan no> <çalışma klasörü> <çıktı.mp4> [müzik] [müzikte ritmin saniyesi] ; önce node derle.mjs
set -euo pipefail; cd "$(dirname "$0")/.."; no=$1 C=$2 O=$3; mkdir -p "$C"; export NODE_PATH=$(npm root -g):$PWD/node_modules
node arac/boyama.cjs "$C" "$no" 1 9999 2>&1 | grep -a '^{\|HATA'
seq 0 3 | xargs -P 4 -I{} sh -c "node arac/boyama.cjs '$C' $no 2.4 1 {}/4 > '$C/p{}.txt' 2>&1"; grep -h HATA "$C"/p?.txt || true
rm -rf "$C/tum"; mkdir "$C/tum"; ln "$C"/k?/*.jpg "$C/tum/" 2>/dev/null || cp "$C"/k?/*.jpg "$C/tum/"
n=$(python3 -c "import json;print(json.load(open('$C/sure.json'))['n'])"); say=$(ls "$C/tum" | wc -l); [ "$n" = "$say" ] || echo "UYARI: $n kare gerekirken $say var"
ffmpeg -v error -y -framerate 30 -i "$C/tum/%05d.jpg" -f s16le -ar 44100 -ac 1 -i "$C/ses.raw" -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -af loudnorm=I=-22:TP=-2 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$C/muziksiz.mp4"
if [ -n "${4:-}" ]; then an=$(python3 -c "import json;print((json.load(open('$C/sure.json'))['renk']+50)/30)"); python3 -I arac/muzik.py "$C/muziksiz.mp4" "$4" "$5" "$an" "$O"; else cp "$C/muziksiz.mp4" "$O"; fi
