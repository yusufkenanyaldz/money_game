#!/usr/bin/env bash
# Renklen APK derleyicisi. Android SDK gerektirmez; araçları Maven Central'dan indirir.
# Kullanım: KEYSTORE=/yol/anahtar.p12 KEYPASS=sifre ./build.sh [cikti.apk | cikti.aab]
# PAKET: uygulama kimliği (telefondaki eski: com.renklen.oyun, mağaza: com.voxanima.oyun). HEDEF: hedef Android sürümü.
# Uzantı .aab ise Play Store paketi yapar (bundletool gerekir).
set -euo pipefail
cd "$(dirname "$0")"; HERE=$PWD; T=${TOOLS:-$HERE/.tools}; W=$(mktemp -d); OUT=${1:-$HERE/Renklen.apk}
mkdir -p "$T"
# Maven Central sınır koyarsa (429) Google'ın resmî aynası denenir; her dosya .sha1 ile denetlenir
al() { local m; for m in https://repo1.maven.org/maven2 https://maven-central.storage-download.googleapis.com/maven2; do
  if curl -fsSL -o "$2.tmp" "$m/$1" && [ "$(curl -fsSL "$m/$1.sha1" | cut -c1-40)" = "$(sha1sum "$2.tmp" | cut -c1-40)" ]; then mv "$2.tmp" "$2"; return 0; fi; done; rm -f "$2.tmp"; echo "indirilemedi: $1" >&2; return 1; }
if [ ! -x "$T/aapt2" ]; then
  al org/apktool/apktool-lib/3.0.3/apktool-lib-3.0.3.jar "$T/apktool-lib.jar"
  (cd "$T" && unzip -o -q -j apktool-lib.jar prebuilt/linux/aapt2 prebuilt/android-framework.jar && chmod +x aapt2)
  cat > "$T/pom.xml" <<P
<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion><groupId>x</groupId><artifactId>x</artifactId><version>1</version><dependencies>
<dependency><groupId>org.smali</groupId><artifactId>smali</artifactId><version>2.5.2</version></dependency>
<dependency><groupId>com.android.tools.build</groupId><artifactId>apksig</artifactId><version>2.3.0</version></dependency></dependencies></project>
P
  (cd "$T" && mvn -q dependency:copy-dependencies -DoutputDirectory=lib)
fi
# Java derlemesi için Android sınıf imzaları (Robolectric android-all, API 34) ve dx
[ -f "$T/android-all.jar" ] || al org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar "$T/android-all.jar"
[ -f "$T/dx.jar" ] || al com/jakewharton/android/repackaged/dalvik-dx/14.0.0_r21/dalvik-dx-14.0.0_r21.jar "$T/dx.jar"
CP="$T/lib/*"
P=${PAKET:-com.renklen.oyun}; HEDEF=${HEDEF:-34}; J=$W/kaynak; mkdir -p "$J"
cp MainActivity.java Hatirlatici.java SorunResmi.java AndroidManifest.xml "$J/"; sed -i "s/com\.renklen\.oyun/$P/g" "$J"/*
[ -n "${AD:-}" ] && sed -i "s/android:label=\"Voxanima\"/android:label=\"$AD\"/" "$J/AndroidManifest.xml"
AAB=; [[ "$OUT" == *.aab ]] && AAB=1
BT=1.18.3; if [ -n "$AAB" ] && [ ! -f "$T/bundletool.jar" ]; then curl -fsSL -o "$T/bundletool.jar" "https://github.com/google/bundletool/releases/download/$BT/bundletool-all-$BT.jar"; fi
# 1) oyun dosyaları
mkdir -p "$W/assets" && cp ../dist/index.html "$W/assets/"
# 2) simge
python3 icon.py "$W/res"
cp -r res/. "$W/res/"
# 3) kaynaklar + manifest
"$T/aapt2" compile --dir "$W/res" -o "$W/res.zip"
"$T/aapt2" link ${AAB:+--proto-format} -o "$W/base.apk" -I "$T/android-framework.jar" --manifest "$J/AndroidManifest.xml" \
  --min-sdk-version 24 --target-sdk-version $HEDEF --version-code ${VCODE:-1} --version-name ${VNAME:-1.0} -A "$W/assets" "$W/res.zip"
# 4) kod
mkdir -p "$W/cls" && javac -nowarn -Xlint:-options --release 8 -cp "$T/android-all.jar" -d "$W/cls" "$J"/*.java
java -cp "$T/dx.jar" com.android.dx.command.Main --dex --min-sdk-version=24 --output="$W/classes.dex" "$W/cls"
if [ -n "$AAB" ]; then
  # Play paketi: modül klasörleri manifest/ dex/ res/ assets/, resources.pb; JAR imzası (yükleme anahtarı)
  M=$W/modul; mkdir -p "$M/dex" "$M/manifest"; (cd "$M" && unzip -q "$W/base.apk" && mv AndroidManifest.xml manifest/); cp "$W/classes.dex" "$M/dex/"
  (cd "$M" && zip -q -r "$W/base.zip" .)
  java -jar "$T/bundletool.jar" build-bundle --modules="$W/base.zip" --output="$W/cikti.aab"
  KP="${KEYPASS:?KEYPASS gerekli}" jarsigner -sigalg SHA256withRSA -digestalg SHA-256 -keystore "${KEYSTORE:?KEYSTORE gerekli}" -storetype PKCS12 -storepass:env KP -signedjar "$OUT" "$W/cikti.aab" "${TAKMA:-voxanima}" >/dev/null
  java -jar "$T/bundletool.jar" validate --bundle="$OUT" >/dev/null; rm -rf "$W"; echo "✓ $OUT ($(du -h "$OUT"|cut -f1))"; exit 0
fi
(cd "$W" && zip -q -j base.apk classes.dex)
# 5) hizala + imzala
python3 align.py "$W/base.apk" "$W/aligned.apk"
javac -cp "$CP" -d "$W" Sign.java
java --add-exports java.base/sun.security.x509=ALL-UNNAMED --add-exports java.base/sun.security.pkcs=ALL-UNNAMED --add-exports java.base/sun.security.util=ALL-UNNAMED -cp "$W:$CP" Sign "$W/aligned.apk" "$OUT" "${KEYSTORE:?KEYSTORE gerekli}" "${KEYPASS:?KEYPASS gerekli}"
rm -rf "$W"; echo "✓ $OUT ($(du -h "$OUT"|cut -f1))"
