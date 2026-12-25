#!/bin/bash
# Açılış filmi: beş sahne (1.mp4 … 5.mp4) → src/film/acilis.webm. Kullanım: arac/film.sh klasör
# Görüntünün altı kırpılır (köşedeki amblem dışarıda kalır).
# Kesimler: 1. sahnede iki gemi birleşmeden önce, 5. sahne kararınca biter.
set -e; K="$1"; C="$(cd "$(dirname "$0")/.." && pwd)/src/film"; mkdir -p "$C"
B=(0.6 0.5 0.3 1.5 4.6); S=(4.6 4.8 4.9 5.0 4.7); G=(-6 -1 3 6 0); f=""; in=()
for i in 0 1 2 3 4; do in+=(-ss "${B[$i]}" -t "${S[$i]}" -i "$K/$((i+1)).mp4"); f+="[$i:v]settb=1/24000,setpts=PTS-STARTPTS,crop=720:1120:0:0,fps=24,format=yuv420p[v$i];[$i:a]aresample=48000,asetpts=PTS-STARTPTS,volume=${G[$i]}dB,alimiter=limit=0.4:level=0[a$i];"; done
f+="[v0][v1]xfade=fade:duration=0.5:offset=4.1[x1];[x1][v2]xfade=fade:duration=0.5:offset=8.4[x2];[x2][v3]xfade=fade:duration=0.5:offset=12.8[x3];[x3][v4]xfade=fade:duration=0.5:offset=17.3,fade=in:d=0.8,fade=out:st=21.2:d=0.8[v];"
f+="[a0][a1]acrossfade=d=0.5[y1];[y1][a2]acrossfade=d=0.5[y2];[y2][a3]acrossfade=d=0.5[y3];[y3][a4]acrossfade=d=0.5,afade=in:d=0.6,afade=out:st=20.8:d=1.2[a]"
ffmpeg -v error -y "${in[@]}" -filter_complex "$f" -map "[v]" -map "[a]" -c:v libvpx-vp9 -crf 31 -b:v 0 -deadline good -cpu-used 3 -row-mt 1 -threads 8 -g 96 -c:a libopus -b:a 96k "$C/acilis.webm"
