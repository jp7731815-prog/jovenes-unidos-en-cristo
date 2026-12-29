package mx.misapps;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.Timestamp;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.firestore.DocumentReference;
import com.google.firebase.firestore.DocumentSnapshot;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.ListenerRegistration;
import com.google.firebase.firestore.Query;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

/** Escucha la nube para avisar al momento, aunque la app esté cerrada. El buzón y las entregas solo le avisan al líder. */
public class Enlace extends Service {
    private interface Aviso { void da(DocumentSnapshot d); }
    private final List<ListenerRegistration> oidos = new ArrayList<>();
    private String escuchando = "";

    private static SharedPreferences notas(Context c) { return c.getSharedPreferences("enlace", MODE_PRIVATE); }

    /** Al reiniciar el celular o actualizar la app. */
    static void volver(Context c) {
        try { if (!notas(c).getString("conf", "").isEmpty()) c.startForegroundService(new Intent(c, Enlace.class)); }
        catch (Exception e) { /* arranca al abrir la app */ }
    }

    @Override public IBinder onBind(Intent i) { return null; }

    private PendingIntent abrir() {
        return PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP), PendingIntent.FLAG_IMMUTABLE);
    }

    @Override public int onStartCommand(Intent i, int f, int id) {
        NotificationManager m = getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("fijo", "Conexión", NotificationManager.IMPORTANCE_MIN));
        m.createNotificationChannel(new NotificationChannel("grupo", "Avisos del grupo", NotificationManager.IMPORTANCE_HIGH));
        m.createNotificationChannel(new NotificationChannel("chat", "Chat y mensajes", NotificationManager.IMPORTANCE_HIGH));
        Notification n = new Notification.Builder(this, "fijo").setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle("Jóvenes Unidos").setContentText("Lista para recibir avisos").setContentIntent(abrir()).setOngoing(true).build();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_REMOTE_MESSAGING);
            else startForeground(1, n);
            return empezar(i == null ? null : i.getStringExtra("conf")) ? START_STICKY : termina();
        } catch (Exception e) { return termina(); }
    }

    private int termina() { calla(); stopForeground(STOP_FOREGROUND_REMOVE); stopSelf(); return START_NOT_STICKY; }

    private void calla() { for (ListenerRegistration o : oidos) o.remove(); oidos.clear(); escuchando = ""; }

    /** conf: {e, k, sil, jefe, api, p}. La cuenta e/k es una al azar que hizo la app; la contraseña del encargado nunca se guarda. */
    private boolean empezar(String conf) throws Exception {
        if (conf != null) notas(this).edit().putString("conf", conf.length() > 2 ? conf : "").apply();
        String g = notas(this).getString("conf", "");
        if (g.isEmpty()) return false;
        JSONObject c = new JSONObject(g);
        if (FirebaseApp.getApps(this).isEmpty()) {
            FirebaseApp.initializeApp(this, new FirebaseOptions.Builder().setApiKey(c.getString("api")).setProjectId(c.getString("p"))
                .setApplicationId("1:470732808623:android:da08fdb23c42d692c58f5a").build());
            String local = c.optString("local"); // pruebas
            if (!local.isEmpty()) { FirebaseAuth.getInstance().useEmulator(local, 9099); FirebaseFirestore.getInstance().useEmulator(local, 8080); }
        }
        FirebaseAuth a = FirebaseAuth.getInstance();
        if (a.getCurrentUser() != null && a.getCurrentUser().getUid().equals(c.getString("sil"))) oye(c);
        else a.signInWithEmailAndPassword(c.getString("e"), c.getString("k")).addOnCompleteListener(r -> { if (r.isSuccessful()) oye(c); else termina(); });
        return true;
    }

    private void oye(JSONObject c) {
        String sil = c.optString("sil");
        boolean jefe = c.optBoolean("jefe");
        if (escuchando.equals(sil + jefe)) return;
        calla();
        escuchando = sil + jefe;
        DocumentReference casa = FirebaseFirestore.getInstance().collection("grupos").document("jovenes");
        escucha(casa.collection("publicado").orderBy("s", Query.Direction.DESCENDING).limit(10), "s", "ultAviso", d -> {
            if (Boolean.TRUE.equals(d.getBoolean("nu")) && !Boolean.TRUE.equals(d.getBoolean("b")) && !sil.equals(d.getString("d"))) avisa("grupo", d.getId(), d.getString("t"), d.getString("x"));
        });
        escucha(casa.collection("partidas").orderBy("s", Query.Direction.DESCENDING).limit(3), "s", "ultJuego", d -> {
            if ("espera".equals(d.getString("e")) && !sil.equals(d.getString("h"))) avisa("grupo", d.getId(), d.getString("n") + " te invita a jugar", d.getString("t"));
        });
        escucha(casa.collection("chat").orderBy("s", Query.Direction.DESCENDING).limit(10), "s", "ultChat", d -> {
            if (Boolean.TRUE.equals(d.getBoolean("b")) || sil.equals(d.getString("d"))) return;
            String f = String.valueOf(d.getString("f")), t = d.getString("t");
            avisa("chat", "chat", d.getString("n"), f.equals("foto") ? "Mandó una foto" : f.equals("audio") ? "Mandó un audio" : f.equals("doc") ? "Mandó un archivo: " + d.getString("nm") : t);
        });
        if (jefe) {
            // Nunca se muestra lo que escribieron: alguien más puede ver la pantalla
            escucha(casa.collection("buzon").orderBy("s", Query.Direction.DESCENDING).limit(10), "s", "ultBuzon", d -> avisa("chat", d.getId(), "Mensaje nuevo en el buzón", "Ábrelo en la app, en Líder."));
            escucha(casa.collection("miembros").orderBy("s", Query.Direction.DESCENDING).limit(10), "s", "ultJoven", d -> { if (!Boolean.TRUE.equals(d.getBoolean("ok"))) avisa("grupo", d.getId(), d.getString("n") + " quiere entrar al grupo", "Acéptalo en la app, en Líder."); });
            escucha(casa.collection("entregas").orderBy("s", Query.Direction.DESCENDING).limit(10), "s", "ultEntrega", d -> avisa("grupo", d.getId(), d.getString("n") + ("examen".equals(d.getString("k")) ? " contestó un examen" : " entregó su tarea"), "Míralo en la app, en Líder."));
        } else escucha(casa.collection("personales").whereEqualTo("a", sil), "s", "ultPersonal", d -> avisa("chat", d.getId(), String.valueOf(d.getString("t")).isEmpty() ? "Mensaje de tu líder" : d.getString("t"), d.getString("x")));
    }

    /** Avisa solo de lo que llegó después de la última vez, y nunca de lo que ya estaba cuando se instaló. */
    private void escucha(Query q, String campo, String marca, Aviso a) {
        SharedPreferences n = notas(this);
        if (!n.contains(marca)) n.edit().putLong(marca, System.currentTimeMillis()).apply();
        oidos.add(q.addSnapshotListener((s, e) -> {
            if (s == null) return;
            long ult = n.getLong(marca, 0), max = ult;
            for (DocumentSnapshot d : s.getDocuments()) {
                Timestamp t = d.getTimestamp(campo);
                if (t == null || t.toDate().getTime() <= ult) continue;
                max = Math.max(max, t.toDate().getTime());
                if (!MainActivity.enPantalla) a.da(d);
            }
            if (max > ult) n.edit().putLong(marca, max).apply();
        }));
    }

    private void avisa(String canal, String id, String titulo, String texto) {
        getSystemService(NotificationManager.class).notify(id.hashCode(), new Notification.Builder(this, canal).setSmallIcon(android.R.drawable.stat_notify_chat)
            .setColor(0xFF4038B5).setContentTitle(titulo).setContentText(texto).setStyle(new Notification.BigTextStyle().bigText(texto)).setShowWhen(true)
            .setVisibility(Notification.VISIBILITY_PRIVATE).setCategory(Notification.CATEGORY_MESSAGE).setContentIntent(abrir()).setAutoCancel(true).build());
    }

    @Override public void onDestroy() { calla(); super.onDestroy(); }
}
