# Betrieb & Deployment

Website (`apps/web`, TanStack Start) läuft auf **Netlify**, Inhalte kommen aus **Sanity**
(`studio`), Formular-Mails über **Resend**, Statistik über **Umami Cloud**.

> Der Agent führt diese Schritte selbst per CLI aus (netlify, sanity, gh) – siehe `CLAUDE.md`.

## 1. Sanity

1. Login, dann Projekt mit Dataset `production` unter sanity.io/manage anlegen:
   ```sh
   pnpm dlx sanity login
   ```
2. `studio/.env` aus `studio/.env.example` anlegen (`SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET=production`).
3. Studio veröffentlichen (Hostname `sgkfurt` → `https://sgkfurt.sanity.studio`, `appId` steht in `studio/sanity.cli.ts`):
   ```sh
   pnpm --filter studio exec sanity deploy
   ```
4. **CORS**: Für das lokale Studio `http://localhost:3333` (mit Credentials) unter
   sanity.io/manage → API → CORS Origins eintragen. Die Website fragt Sanity nur
   serverseitig ab und braucht keinen Eintrag.
5. **Mitglieder** einladen (Members → Invite): Vorstand als _Editor_, Admin-Rolle nur für 1–2 Personen.
6. Typen nach Schemaänderungen neu erzeugen: `pnpm typegen`.

## 2. Altdaten importieren

Das Skript liest die alte Seite (live oder aus einer gespiegelten Kopie) und schreibt
`migration-output/legacy.ndjson` plus `migration-output/_redirects`.

```sh
pnpm --filter scripts migrate                       # lädt www.sgkfurt.de live
pnpm --filter scripts migrate --source ./spiegel    # oder lokale Kopie (Galerien unter g/Bilder_*.html)
```

Vor dem Import Kontingent des Sanity-Plans prüfen (≈ 1 400 Galeriefotos + 3 PDFs).
Bilder und PDFs lädt die Sanity CLI (`@sanity/import`) beim Import lokal von `www.sgkfurt.de`
herunter und dann zu Sanity hoch (≈ 370 MB je Richtung) – die alte Seite muss dafür noch
erreichbar sein. Der alte Server ist langsam (bis 15 s pro Bild), der Import dauert über eine
Stunde; Bilder, die dabei scheitern, fehlen nur im Dokument (`--allow-failing-assets`). Danach
auf fehlende Bilder prüfen und betroffene Dokumente einzeln erneut importieren (bereits
vorhandene Bilder erkennt Sanity am Hash und lädt sie nicht doppelt hoch).

```sh
cd studio
pnpm exec sanity dataset import ../migration-output/legacy.ndjson production --replace --allow-failing-assets
```

- IDs sind deterministisch (`legacy-…`, `page-<key>`, `siteSettings`): ein erneuter Import
  überschreibt statt zu duplizieren. Achtung: `--replace` überschreibt auch im Studio
  geänderte Dokumente gleicher ID – inzwischen gesetzt sind u. a. Titelbilder der
  Neuigkeiten und Galerien sowie deren Alternativtexte.
- Tippfehler der alten Seite korrigiert das Skript beim Übernehmen
  (`scripts/migrate-legacy/corrections.ts`); weitere Korrekturen dort ergänzen.
- Danach prüfen: Datenschutzerklärung (**Entwurf**, vom Vorstand prüfen lassen),
  Impressum, Beitragstabelle, Bild-Alternativtexte, Titelbilder der Neuigkeiten.
- Neue `_redirects` nach `apps/web/public/_redirects` kopieren, falls sich Galerien geändert haben.

## 3. Netlify

1. Neue Site aus dem GitHub-Repo. Im UI **Base directory leer (`/`)** und
   **Package directory = `apps/web`** setzen (dort liegt `netlify.toml` mit Build-Befehl und
   Publish-Ordner, Pfade relativ zum Repo-Root); sonst nichts überschreiben.
2. Umgebungsvariablen (Site configuration → Environment variables):

   | Variable                 | Wert                                  | Scope           |
   | ------------------------ | ------------------------------------- | --------------- |
   | `VITE_SANITY_PROJECT_ID` | Sanity-Projekt-ID                     | Builds, Runtime |
   | `VITE_SANITY_DATASET`    | `production`                          | Builds, Runtime |
   | `VITE_SITE_URL`          | `https://www.sgkfurt.de`              | Builds, Runtime |
   | `VITE_UMAMI_WEBSITE_ID`  | Website-ID aus Umami Cloud (optional) | Builds          |
   | `RESEND_API_KEY`         | API-Key aus Resend                    | Functions       |
   | `MAIL_FROM`              | `SGK Website <website@sgkfurt.de>`    | Functions       |

   Ohne `RESEND_API_KEY` schlägt das Formular in Produktion bewusst fehl (statt Mails zu
   verschlucken). `MAIL_DRY_RUN=true` nur für Deploy-Previews/Tests setzen.

3. pnpm-Build-Skripte: esbuild (über das Netlify-Plugin) braucht Freigabe –
   einmalig lokal `pnpm approve-builds` ausführen und die Änderung committen.
4. **Domain**: `www.sgkfurt.de` als Primärdomain, `sgkfurt.de` leitet darauf um. Beim
   bisherigen DNS-Anbieter:
   - `www` → `CNAME` auf `<site>.netlify.app`
   - Apex `sgkfurt.de` → `A` auf Netlifys Load-Balancer-IP (siehe Netlify-Domain-Dialog)
     oder DNS komplett an Netlify delegieren.
   - TLS-Zertifikat stellt Netlify automatisch aus.
5. **Cache nach Veröffentlichung**: Seiten werden 5 min am CDN gecacht
   (`stale-while-revalidate`). Für sofortige Aktualisierung in Sanity (API → Webhooks)
   einen Webhook auf einen Netlify **Build Hook** anlegen (Filter: alle Dokumenttypen,
   Trigger: Create/Update/Delete) – oder einfach 5 Minuten warten.

## 4. Resend (Formular-Mails)

1. Domain `sgkfurt.de` in Resend hinzufügen.
2. Die angezeigten DNS-Einträge setzen: **SPF** (TXT auf `send`-Subdomain),
   **DKIM** (TXT `resend._domainkey`), MX für Bounces; zusätzlich **DMARC**:
   `_dmarc.sgkfurt.de TXT "v=DMARC1; p=none; rua=mailto:vorstand@sgkfurt.de"`.
3. Nach Verifizierung API-Key (nur _Sending access_) erzeugen → `RESEND_API_KEY`.
4. Empfänger stellt der Vorstand im Studio unter _Einstellungen → Formular-Empfänger_ ein
   (Fallback `vorstand@sgkfurt.de`).

## 5. Umami (Statistik, cookielos)

1. Konto auf cloud.umami.is (EU-Region), Website `www.sgkfurt.de` anlegen.
2. Website-ID als `VITE_UMAMI_WEBSITE_ID` setzen und neu deployen. Ohne ID wird kein
   Tracking-Skript ausgeliefert.

## 6. Entwicklung & Qualität

```sh
pnpm install
pnpm dev                # Website auf :3000 (ohne Projekt-ID mit Beispieldaten)
pnpm dev:studio         # Studio auf :3333
pnpm lint && pnpm typecheck && pnpm test
pnpm test:e2e           # Playwright; lokaler Chrome: PLAYWRIGHT_CHROMIUM_PATH=/pfad/zu/chrome
```

Mit `SANITY_FIXTURES=true` nutzt die Website immer die Beispieldaten (E2E-Tests, CI).
