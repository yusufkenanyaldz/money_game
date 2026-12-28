package com.renklen.oyun;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

/** Yarım kalan hayvanı hatırlatır. Sunucu yok: metinler ve saatler telefonda durur, sıradaki tek alarm kurulur. */
public class Hatirlatici extends BroadcastReceiver {
    static final String KANAL = "hatirlatma"; static final int NO = 7;
    static SharedPreferences depo(Context c) { return c.getSharedPreferences("hatir", Context.MODE_PRIVATE); }

    static void yaz(Context c, String liste) { depo(c).edit().putString("l", liste).apply(); kur(c); }

    private static PendingIntent niyet(Context c) {
        int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(c, NO, new Intent(c, Hatirlatici.class).setAction("com.renklen.oyun.HATIRLAT"), f);
    }

    static void kur(Context c) {
        AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE); if (a == null) return;
        a.cancel(niyet(c));
        try {
            JSONArray l = new JSONArray(depo(c).getString("l", "[]")); long s = System.currentTimeMillis(), en = Long.MAX_VALUE;
            for (int i = 0; i < l.length(); i++) { long t = l.getJSONObject(i).getLong("t"); if (t > s && t < en) en = t; }
            if (en != Long.MAX_VALUE) a.set(AlarmManager.RTC, en, niyet(c));
        } catch (Exception e) { /* bozuk liste: hatırlatma yok */ }
    }

    @Override public void onReceive(Context c, Intent i) {
        if (i != null && "com.renklen.oyun.HATIRLAT".equals(i.getAction())) {
            try {
                JSONArray l = new JSONArray(depo(c).getString("l", "[]")); long s = System.currentTimeMillis(), en = 0; JSONObject q = null;
                for (int j = 0; j < l.length(); j++) { long t = l.getJSONObject(j).getLong("t"); if (t <= s && t > en) { en = t; q = l.getJSONObject(j); } }
                int saat = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY);
                if (q != null && s - en < 6 * 3600000L && saat >= 9 && saat < 22) goster(c, q.getString("b"), q.getString("m"));
            } catch (Exception e) { /* bozuk liste */ }
        }
        kur(c); // telefon yeniden açılınca da sıradaki kurulur
    }

    private static void goster(Context c, String baslik, String metin) {
        NotificationManager n = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); if (n == null) return;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) { n.createNotificationChannel(new NotificationChannel(KANAL, "Yarım kalan hayvan", NotificationManager.IMPORTANCE_DEFAULT)); b = new Notification.Builder(c, KANAL); }
        else b = new Notification.Builder(c);
        int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0);
        PendingIntent ac = PendingIntent.getActivity(c, 1, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), f);
        int simge = c.getResources().getIdentifier("bildirim", "drawable", c.getPackageName());
        b.setSmallIcon(simge != 0 ? simge : c.getApplicationInfo().icon).setContentTitle(baslik).setContentText(metin).setStyle(new Notification.BigTextStyle().bigText(metin)).setColor(0xFFE8752B).setAutoCancel(true).setContentIntent(ac);
        try { n.notify(NO, b.build()); } catch (SecurityException e) { /* izin yok */ }
    }
}
