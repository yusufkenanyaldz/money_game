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
        /* telefonda dikey, tablette her yöne döner; döndürünce oyun baştan başlamaz (configChanges) */
        if (getResources().getConfiguration().smallestScreenWidthDp >= 600) {
            setRequestedOrientation(android.content.pm.ActivityInfo.SCREEN_ORIENTATION_FULL_USER);
        }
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
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
        tamEkran();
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

    @Override
    public void onBackPressed() {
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
    protected void onResume() {
        super.onResume();
        ((android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE)).cancel(Hatirlatici.NO);
        web.onResume();
    }
}
