#!/usr/bin/env bash
# İki uygulamayı derler: asıl oyun ve ayrı kayıtlı "Baştan".
# Kullanım: KEYSTORE=/yol/veyra.p12 KEYPASS=… bash arac/paket.sh <sürüm kodu> <sürüm adı> <çıktı klasörü>
# Sürüm kodu her seferinde artmalı (3.9 = 40). Anahtar ve şifre depoya ASLA girmez; kullanıcıda durur, ondan istenir.
set -euo pipefail
cd "$(dirname "$0")/.."; K=$PWD; mkdir -p "$3"; C=$(cd "$3" && pwd); export VCODE=$1 VNAME=$2 TOOLS=${TOOLS:-$K/android/.tools}
: "${KEYSTORE:?KEYSTORE gerekli}" "${KEYPASS:?KEYPASS gerekli}"
node derle.mjs | tail -1
bash android/build.sh "$C/Voxanima-$2.apk"
W=$(mktemp -d); mkdir -p "$W/dist"; cp dist/index.html "$W/dist/"; mkdir "$W/android"; (cd android && tar --exclude=.tools --exclude='*.apk' -cf - .) | tar -xf - -C "$W/android"
sed -i 's/com\.renklen\.oyun/com.renklen.yeni/g' "$W"/android/*.java "$W/android/AndroidManifest.xml"
sed -i 's/android:label="Voxanima"/android:label="Voxanima Baştan"/' "$W/android/AndroidManifest.xml"
bash "$W/android/build.sh" "$C/Voxanima-Bastan-$2.apk"; rm -rf "$W"
for a in "Voxanima-$2" "Voxanima-Bastan-$2"; do unzip -p "$C/$a.apk" assets/index.html | cmp - dist/index.html && echo "$a: içi oyunla aynı"; done
