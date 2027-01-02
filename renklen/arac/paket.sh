#!/usr/bin/env bash
# Telefon uygulamalarını ve istenirse Play Store paketini derler. Oyunun kendisi aynı dosyadır.
# Telefon:  KEYSTORE=/yol/veyra.p12 KEYPASS=… bash arac/paket.sh <sürüm kodu> <sürüm adı> <çıktı klasörü>
# Mağaza:   YUKLEME=/yol/voxanima-yukleme.p12 YUKLEMEPASS=… (birlikte ya da tek başına) aynı komut → .aab
# Sürüm kodu her seferinde artmalı (3.9 = 40, 3.9.5 = 41, 3.9.6 = 42, 3.9.7 = 43, 3.9.8 = 44, 3.9.9 = 45, 3.9.10 = 46, 3.9.11 = 47, 3.9.12 = 48, 3.9.13 = 49, 3.9.14 = 50, 3.9.15 = 51, 3.9.16 = 52, 3.9.17 = 53, 3.9.18 = 54, 3.9.19 = 55, 3.9.20 = 56, 3.9.21 = 57, 3.9.22 = 58, 3.9.23 = 59, 3.9.24 = 60, 3.9.25 = 61, 3.9.26 = 62, 3.9.27 = 63, 3.9.28 = 64, 3.9.29 = 65, 3.9.30 = 66). Anahtarlar ve şifreler depoya ASLA girmez; kullanıcıda durur, ondan istenir.
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p "$3"; C=$(cd "$3" && pwd); export VCODE=$1 VNAME=$2 TOOLS=${TOOLS:-$PWD/android/.tools}
[ -n "${KEYSTORE:-}${YUKLEME:-}" ] || { echo "KEYSTORE ya da YUKLEME gerekli" >&2; exit 1; }
node derle.mjs | tail -1
bak() { unzip -p "$1" "$2" | cmp - dist/index.html && echo "$(basename "$1"): içi oyunla aynı"; }
if [ -n "${KEYSTORE:-}" ]; then
  bash android/build.sh "$C/Voxanima-$2.apk"; bak "$C/Voxanima-$2.apk" assets/index.html
  PAKET=com.renklen.yeni AD="Voxanima Baştan" bash android/build.sh "$C/Voxanima-Bastan-$2.apk"; bak "$C/Voxanima-Bastan-$2.apk" assets/index.html
fi
if [ -n "${YUKLEME:-}" ]; then
  KEYSTORE=$YUKLEME KEYPASS=${YUKLEMEPASS:?YUKLEMEPASS gerekli} PAKET=com.voxanima.oyun HEDEF=36 bash android/build.sh "$C/Voxanima-Play-$2.aab"; bak "$C/Voxanima-Play-$2.aab" base/assets/index.html
fi
