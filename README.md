# Packliste – Reise- & Gepäckplaner (PWA)

Offline-fähige Web-App (PWA) mit allen **34 historischen Reisen**, **200 Katalog-Artikeln** in Excel-Reihenfolge, kalibrierten Gewichten (ca. 1,85 m / 80 kg, Gr. M–L, Jeans 32/32), Flug- & Gepäckregeln, manuellem Auswahl-Modus und vorkonfiguriertem **Supabase Cloud-Sync**.

---

## Auf GitHub Pages hochladen

1. Auf **github.com** ein neues Repository anlegen (z. B. `packliste`, **Public**).
2. Alle Dateien aus diesem Paket (`index.html`, `app.js`, `data.js`, `styles.css`, `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md`, `supabase-schema.sql`) direkt ins Hauptverzeichnis hochladen und mit **Commit changes** speichern.
3. Im Repository unter **Settings → Pages → Build and deployment**:
   * **Source:** `Deploy from a branch`
   * **Branch:** `main` und Ordner `/ (root)` → **Save**.
4. Nach ca. 1–2 Minuten ist die App unter `https://<dein-github-name>.github.io/packliste/` erreichbar.

---

## PC & Handy synchronisieren

Deine Supabase Project URL (`https://seufbkrpebmhzfxalewg.supabase.co`) und der öffentliche Publishable Key sind bereits fest im Code hinterlegt (geschützt durch Row Level Security auf `public.packliste_state`).

1. **Einmalig in Supabase:** Unter **Authentication → Users** sicherstellen, dass ein bestätigter E-Mail-Nutzer existiert (und unter **Authentication → Providers** `Email` aktiv ist).
2. **Auf dem PC:** GitHub-Pages-URL öffnen → Tab **Reisen & Sync** → **E-Mail** und **Passwort** eingeben → **Anmelden & Verbinden** (Auto-Sync ist standardmäßig aktiv).
3. **Auf dem Handy:** Dieselbe URL öffnen, im Tab **Reisen & Sync** mit derselben E-Mail und demselben Passwort anmelden – fertig. Die App synchronisiert ab sofort automatisch beim Öffnen, beim Zurückkehren in die App und nach jeder Änderung.

---

## Als App auf dem Smartphone installieren

* **Android (Chrome):** Menü (**⋮**) → **„App installieren“** bzw. **„Zum Startbildschirm hinzufügen“**.
* **iPhone (Safari):** **Teilen** → **„Zum Home-Bildschirm“** → **Hinzufügen**.
