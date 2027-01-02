package com.renklen.oyun;

import android.app.Activity;
import android.graphics.Bitmap;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

/* Renklen kabuğu: tek dosyalık oyunu WebView'de açar. İnternet izni yoktur, kayıt telefonda durur.
 * Titreşim "RenklenAndroid" köprüsünden, geri tuşu oyundaki window.RenklenGeri işlevinden geçer. */
public class MainActivity extends Activity {
    private WebView web;
    private Vibrator titresim;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        yon(getResources().getConfiguration());
        titresim = (Vibrator) getSystemService(VIBRATOR_SERVICE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        /* görüntü kamera deliğinin arkasına kadar uzanır (Android 9 ve sonrası), üstte siyah şerit kalmaz */
        if (android.os.Build.VERSION.SDK_INT >= 28) {
            try {
                WindowManager.LayoutParams p = getWindow().getAttributes();
                p.getClass().getField("layoutInDisplayCutoutMode").setInt(p, 1);
                getWindow().setAttributes(p);
            } catch (Exception e) {
                /* desteklemeyen telefonda eskisi gibi kalır */
            }
        }
        if (Build.VERSION.SDK_INT >= 33) geriDinle();
        ac();
    }

    /* Android 13 ve sonrası: geri tuşu buradan gelir. Android 16 hedefinde onBackPressed hiç çağrılmaz. */
    @android.annotation.TargetApi(33)
    private void geriDinle() {
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,
            new android.window.OnBackInvokedCallback() {
                public void onBackInvoked() {
                    geri();
                }
            });
    }

    /* telefonda dikey, tablette ve açılmış katlanır telefonda her yöne döner; döndürünce oyun baştan başlamaz (configChanges) */
    private boolean yanda; // köyde sürerken: dönünce gelen ayar değişikliği ekranı geri dikleştirmesin

    private void yon(android.content.res.Configuration k) {
        if (yanda) return;
        setRequestedOrientation(k.smallestScreenWidthDp >= 600 ? android.content.pm.ActivityInfo.SCREEN_ORIENTATION_FULL_USER
            : android.content.pm.ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
    }

    @Override
    public void onConfigurationChanged(android.content.res.Configuration k) {
        super.onConfigurationChanged(k);
        yon(k);
    }

    /* WebView'i kurar; görüntü işlemi sistemce kapatılırsa (bellek dolunca) yeniden çağrılır */
    private void ac() {
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setBackgroundColor(0xFF000000);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setHapticFeedbackEnabled(false);
        web.addJavascriptInterface(new Kopru(), "RenklenAndroid");
        /* video başlamadan önce çıkan kocaman oynat simgesinin yerine saydam nokta */
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                return Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
            }
        });
        if (Build.VERSION.SDK_INT >= 26) web.setWebViewClient(new Istemci());
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
        tamEkran();
    }

    /* Oyunun çalıştığı işlem kapanırsa uygulama çökmesin, kayıttan yeniden açılsın */
    @android.annotation.TargetApi(26)
    private class Istemci extends android.webkit.WebViewClient {
        @Override
        public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
            if (v != web) return true;
            android.view.ViewGroup ust = (android.view.ViewGroup) v.getParent();
            if (ust != null) ust.removeView(v);
            v.destroy();
            ac();
            return true;
        }
    }

    @SuppressWarnings("deprecation")
    private void tamEkran() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    class Kopru {
        /* [{t: ms, b: başlık, m: metin}] sıradaki hatırlatmalar; boş liste hepsini siler */
        @JavascriptInterface
        public void bildirimler(String liste) {
            Hatirlatici.yaz(MainActivity.this, liste);
        }

        /* kaydın telefondaki ikinci kopyası: WebView deposu geç yazar, uygulama aniden kapanırsa son dakikalar kaybolmasın */
        @JavascriptInterface
        public void yedek(String kayit) {
            getSharedPreferences("yedek", MODE_PRIVATE).edit().putString("k", kayit).apply();
        }

        @JavascriptInterface
        public String yedekOku() {
            return getSharedPreferences("yedek", MODE_PRIVATE).getString("k", "");
        }

        /* oyun oynanırken ekran kararmaz, uzun süre dokunulmazsa telefonun kendi ayarı işler */
        @JavascriptInterface
        public void ekranAcik(final boolean acik) {
            runOnUiThread(new Runnable() {
                public void run() {
                    if (acik) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                }
            });
        }

        /* köyde araç sürerken ekran yan döner, inince dikleşir */
        @JavascriptInterface
        public void yon(final int yan) {
            runOnUiThread(new Runnable() {
                public void run() {
                    yanda = yan == 1;
                    if (yanda) setRequestedOrientation(android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                    else MainActivity.this.yon(getResources().getConfiguration());
                }
            });
        }

        /* bildirimler telefon ayarından kapatılmış olabilir: oyun "açık" demesin, ayarı açtırsın */
        @JavascriptInterface
        public boolean izinVar() {
            return Build.VERSION.SDK_INT < 24 || ((android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE)).areNotificationsEnabled();
        }

        @JavascriptInterface
        public void izinAyar() {
            runOnUiThread(new Runnable() {
                public void run() {
                    try {
                        android.content.Intent i = new android.content.Intent("android.settings.APP_NOTIFICATION_SETTINGS");
                        i.putExtra("android.provider.extra.APP_PACKAGE", getPackageName());
                        i.putExtra("app_package", getPackageName());
                        i.putExtra("app_uid", getApplicationInfo().uid);
                        startActivity(i);
                    } catch (RuntimeException e) {
                        /* ayar ekranı yoksa bir şey olmaz */
                    }
                }
            });
        }

        /* sürüm ve telefon: "Sorun bildir" mesajına yazılır */
        @JavascriptInterface
        public String cihaz() {
            String v = "";
            try {
                v = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            } catch (Exception e) {
                /* sürüm okunamadı, boş kalır */
            }
            return "Sürüm " + v + ", " + Build.MANUFACTURER + " " + Build.MODEL + ", Android " + Build.VERSION.RELEASE;
        }

        /* o anki ekranı küçültüp geçici dosyaya yazar (Android 8 ve sonrası) */
        @JavascriptInterface
        public void resimCek() {
            runOnUiThread(new Runnable() {
                public void run() {
                    SorunResmi.dosya(MainActivity.this).delete();
                    if (Build.VERSION.SDK_INT >= 26) ekraniYaz();
                }
            });
        }

        /* mesajı ve varsa resmi paylaşma penceresine verir; kime gideceğini oyuncu seçer */
        @JavascriptInterface
        public void sorun(final String metin) {
            runOnUiThread(new Runnable() {
                public void run() {
                    try {
                        android.content.Intent i = new android.content.Intent(android.content.Intent.ACTION_SEND);
                        i.putExtra(android.content.Intent.EXTRA_TEXT, metin);
                        i.putExtra(android.content.Intent.EXTRA_SUBJECT, "Voxanima sorun bildirimi");
                        if (SorunResmi.dosya(MainActivity.this).length() > 0) {
                            android.net.Uri u = android.net.Uri.parse("content://" + SorunResmi.YER + "/" + System.currentTimeMillis() + ".jpg");
                            i.setType("image/jpeg");
                            i.putExtra(android.content.Intent.EXTRA_STREAM, u);
                            i.setClipData(android.content.ClipData.newRawUri("", u));
                            i.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        } else i.setType("text/plain");
                        startActivity(android.content.Intent.createChooser(i, "Kime gönderelim?"));
                    } catch (RuntimeException e) {
                        /* paylaşacak uygulama yoksa bir şey olmaz */
                    }
                }
            });
        }

        /* Android 13 ve sonrası bildirim için izin ister */
        @JavascriptInterface
        public void izinIste() {
            runOnUiThread(new Runnable() {
                public void run() {
                    if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[] {"android.permission.POST_NOTIFICATIONS"}, 1);
                }
            });
        }

        /* "80" ya da "titre,bekle,titre" (ms), tarayıcıdaki navigator.vibrate ile aynı düzen */
        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void titre(String desen) {
            if (titresim == null || !titresim.hasVibrator()) return;
            try {
                String[] p = desen.split(",");
                long[] d = new long[p.length + 1];
                long toplam = 0;
                for (int i = 0; i < p.length; i++) {
                    d[i + 1] = Math.max(0, Math.min(1000, Long.parseLong(p[i].trim())));
                    toplam += d[i + 1];
                }
                if (toplam == 0) titresim.cancel();
                else if (Build.VERSION.SDK_INT >= 26) titresim.vibrate(VibrationEffect.createWaveform(d, -1));
                else titresim.vibrate(d, -1);
            } catch (RuntimeException e) {
                /* bozuk desen: titreşim atlanır, oyun sürer */
            }
        }
    }

    @android.annotation.TargetApi(26)
    private void ekraniYaz() {
        try {
            View k = getWindow().getDecorView();
            float o = Math.min(1f, 720f / Math.max(1, Math.min(k.getWidth(), k.getHeight())));
            final Bitmap b = Bitmap.createBitmap(Math.max(1, Math.round(k.getWidth() * o)), Math.max(1, Math.round(k.getHeight() * o)), Bitmap.Config.ARGB_8888);
            android.view.PixelCopy.request(getWindow(), b, new android.view.PixelCopy.OnPixelCopyFinishedListener() {
                public void onPixelCopyFinished(int s) {
                    if (s != android.view.PixelCopy.SUCCESS) return;
                    try (java.io.FileOutputStream f = new java.io.FileOutputStream(SorunResmi.dosya(MainActivity.this))) {
                        b.compress(Bitmap.CompressFormat.JPEG, 82, f);
                    } catch (java.io.IOException e) {
                        SorunResmi.dosya(MainActivity.this).delete();
                    }
                }
            }, new android.os.Handler(getMainLooper()));
        } catch (RuntimeException e) {
            /* resimsiz gönderilir */
        }
    }

    @Override
    public void onBackPressed() {
        geri();
    }

    private void geri() {
        if (web == null) return;
        web.evaluateJavascript("!!(window.RenklenGeri&&window.RenklenGeri())", new ValueCallback<String>() {
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }

    @Override
    public void onWindowFocusChanged(boolean odak) {
        super.onWindowFocusChanged(odak);
        if (odak) tamEkran();
    }

    @Override
    protected void onPause() {
        if (titresim != null) titresim.cancel();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    protected void onResume() {
        super.onResume();
        ((android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE)).cancel(Hatirlatici.NO);
        web.onResume();
    }
}
