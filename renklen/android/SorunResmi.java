package com.renklen.oyun;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.File;
import java.io.FileNotFoundException;

/* "Sorun bildir" ile paylaşılan tek ekran resmi. Dışarıya kapalıdır; yalnız oyuncunun paylaşırken seçtiği uygulama, o an verilen izinle okur. */
public class SorunResmi extends ContentProvider {
    static final String YER = "com.renklen.oyun.sorun";

    static File dosya(android.content.Context c) {
        return new File(c.getCacheDir(), "sorun.jpg");
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public String getType(Uri u) {
        return "image/jpeg";
    }

    @Override
    public ParcelFileDescriptor openFile(Uri u, String kip) throws FileNotFoundException {
        if (!"r".equals(kip)) throw new FileNotFoundException("yalnız okunur");
        return ParcelFileDescriptor.open(dosya(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    /* paylaşılan uygulamalar ad ve boy sorar */
    @Override
    public Cursor query(Uri u, String[] sutun, String s, String[] a, String o) {
        if (sutun == null) sutun = new String[] {"_display_name", "_size"};
        MatrixCursor c = new MatrixCursor(sutun, 1);
        Object[] v = new Object[sutun.length];
        for (int i = 0; i < sutun.length; i++) {
            if ("_display_name".equals(sutun[i])) v[i] = "voxanima-sorun.jpg";
            else if ("_size".equals(sutun[i])) v[i] = dosya(getContext()).length();
            else if ("mime_type".equals(sutun[i])) v[i] = "image/jpeg";
        }
        c.addRow(v);
        return c;
    }

    @Override
    public Uri insert(Uri u, ContentValues v) {
        return null;
    }

    @Override
    public int delete(Uri u, String s, String[] a) {
        return 0;
    }

    @Override
    public int update(Uri u, ContentValues v, String s, String[] a) {
        return 0;
    }
}
