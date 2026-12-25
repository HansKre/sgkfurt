# Segler-Gemeinschaft Kirchentellinsfurt – Website

Die Website der Segler-Gemeinschaft Kirchentellinsfurt (SGK) unter
[www.sgkfurt.de](https://www.sgkfurt.de). Sie informiert über den Verein, Termine,
Regatten, Jugendarbeit und Mitgliedschaft und zeigt Fotos vom Vereinsleben.

Die alte Seite bestand aus vielen einzelnen `.html`-Dateien, die man von Hand bearbeiten
musste. Die neue Seite trennt zwei Dinge:

- **Inhalte** (Texte, Termine, Fotos) pflegt der Vorstand bequem im Browser – im
  **Sanity Studio**, ganz ohne Programmierkenntnisse.
- **Aussehen und Technik** stecken im Code dieses Repositorys und laufen bei **Netlify**.

## Inhalt

1. [Was die Website bietet](#was-die-website-bietet)
2. [Inhalte pflegen (Sanity Studio)](#inhalte-pflegen-sanity-studio)
3. [Bei Google gefunden werden (SEO)](#bei-google-gefunden-werden-seo)
4. [Weiterleitungen von der alten Seite](#weiterleitungen-von-der-alten-seite)
5. [Umzug der alten Inhalte (Migration)](#umzug-der-alten-inhalte-migration)
6. [So funktioniert die Website (Architektur)](#so-funktioniert-die-website-architektur)
7. [Technik (Tech-Stack)](#technik-tech-stack)
8. [Entwicklung](#entwicklung)
9. [Deployment & Releases](#deployment--releases)
10. [Projektstruktur](#projektstruktur)

## Was die Website bietet

| Seite                        | Inhalt                                                |
| ---------------------------- | ----------------------------------------------------- |
| Startseite `/`               | Begrüßung, nächste Termine, aktuelle Neuigkeiten      |
| `/neuigkeiten`               | Berichte und Neuigkeiten aus dem Verein               |
| `/termine`                   | Alle Termine, auch als Kalender-Abo (`/termine.ics`)  |
| `/regatten`                  | Regatten mit Ergebnissen                              |
| `/galerie`                   | Fotogalerien                                          |
| `/verein`                    | Verein, Vereinsboote, Vorstand, Lageplan, Anleitungen |
| `/jugend`                    | Kindersegeln und Ferienprogramm                       |
| `/mitmachen`                 | Mitgliedschaft, Beiträge, Kontaktformular             |
| `/spenden`                   | Spendeninformationen und Bankverbindung               |
| `/impressum`, `/datenschutz` | Rechtliches                                           |

## Inhalte pflegen (Sanity Studio)

Das Studio ist unter **https://sgkfurt.sanity.studio** erreichbar. Zugang erhält man über eine
Einladung durch einen Admin.

| Bereich im Studio | Erscheint auf der Website                                              |
| ----------------- | ---------------------------------------------------------------------- |
| Neuigkeiten       | `/neuigkeiten` und Startseite                                          |
| Termine           | `/termine`, Startseite, Kalender-Abo                                   |
| Regatten          | `/regatten`                                                            |
| Galerien          | `/galerie`                                                             |
| Verein → Vorstand | `/verein` (Abschnitt Vorstand)                                         |
| Verein → Boote    | `/verein`                                                              |
| Downloads         | `/verein` (Bereich Anleitungen), `/jugend` (Bereich Jugend)            |
| Seiten            | Verein, Jugend, Spenden, Impressum, Datenschutz (inkl. Abschnitten)    |
| Einstellungen     | Kontaktdaten, Beiträge, Bankverbindung, Formular-Empfänger, Startseite |

So geht's:

1. Im Studio bearbeiten und auf **„Publish"** klicken.
2. Spätestens nach **5 Minuten** ist die Änderung auf der Website sichtbar.
3. Bilder immer mit **Alternativtext** versehen – wichtig für blinde Menschen und für die
   Google-Bildersuche.
4. **PDFs** (Aufbauanleitungen, Flyer …) sind eigene Einträge unter **Downloads**. Datei
   austauschen: Eintrag öffnen, neue Datei hochladen, „Publish". Neue Anleitung: neuen Eintrag
   mit Bereich „Anleitungen" anlegen – sie erscheint automatisch auf `/verein`.
5. Im Text einer Neuigkeit oder Seite lässt sich ein Download über die Schaltfläche
   **„Download"** (neben „Link") verlinken. Der Link zeigt immer auf die aktuelle Datei.
6. **Abschnitte**: Jede Seite (außer Impressum/Datenschutz) hat eine Liste **„Abschnitte"**.
   Jeder Abschnitt erscheint mit eigener Überschrift unter dem Seiteninhalt, in der Reihenfolge
   im Studio (per Ziehen sortierbar). Beispiel: „Ferienprogramm" ist ein Abschnitt der Seite
   Jugend. Die **Sprungmarke** ergibt den Direktlink (`/jugend#ferienprogramm`) – bestehende
   Sprungmarken nicht ändern, sonst laufen Links ins Leere.
7. Seiten haben ein Feld **Suchmaschinen & Vorschau** (Kurzbeschreibung). Das bestimmt, wie
   die Seite bei Google und beim Teilen (z. B. in WhatsApp) aussieht; als Vorschaubild dient
   das Titelbild.

Für Inhaltsänderungen ist **kein Entwickler und kein neues Release** nötig.

### Rollen

**Plan:** Das Projekt läuft im kostenlosen **Growth-Trial** bis **22.01.2027**. Danach stellt
Sanity automatisch auf den **Free-Plan** um. Vorzeitig auf Free wechseln geht nicht. Auf Free
gibt es nur **Administrator** und **Viewer**. Wer dann eine andere Rolle hat (z. B. Editor),
wird automatisch Viewer und kann nichts mehr bearbeiten. Den aktuellen Plan zeigt
[sanity.io/manage](https://www.sanity.io/manage) → Projekt → **Plan**.

| Rolle                   | Inhalte           | Veröffentlichen | Projekteinstellungen                                                          | Für wen                              | Plan      |
| ----------------------- | ----------------- | --------------- | ----------------------------------------------------------------------------- | ------------------------------------ | --------- |
| **Administrator**       | lesen + schreiben | ✅              | alles (Mitglieder, Plan, API, CORS, Tokens, Datasets)                         | Vorstand, Technik                    | alle      |
| **Developer**           | lesen + schreiben | ✅              | Technik (Deploy, CORS, Tokens, Datasets), Mitglieder nicht löschen, kein Plan | Entwickler                           | ab Growth |
| **Editor**              | lesen + schreiben | ✅              | eingeschränkt (bestehende Datasets ändern, keine neuen anlegen)               | Redaktion                            | ab Growth |
| **Contributor**         | nur Entwürfe      | ❌              | keine                                                                         | Autoren, Freigabe durch einen Editor | ab Growth |
| **Viewer**              | nur lesen         | ❌              | keine                                                                         | Mitlesen, Prüfen                     | alle      |
| **Blueprints Deployer** | keine             | ❌              | nur Blueprints-Stacks (Infrastruktur) deployen                                | Automatisierung (CI/CD)              | neu       |

Eigene Rollen (Custom Roles) gibt es nur im Enterprise-Plan.

### Andere einladen

- [sanity.io/manage](https://www.sanity.io/manage) → Projekt auswählen → **Members** →
  **Invite members**: E-Mail eingeben und Rolle wählen.
  - **Administrator** für alle, die Inhalte pflegen. Auf Free ist das die einzige Rolle mit
    Schreibrecht.
  - **Editor** nur mit Growth-Plan: Inhalte bearbeiten und veröffentlichen, ohne Zugriff auf
    die Einstellungen.
  - **Viewer** für alle, die nur mitlesen.
- Alternativ über die CLI:
  `pnpm --filter studio exec sanity users invite <email> --role administrator`
- Rolle eines bestehenden Mitglieds ändern: sanity.io/manage → **Members** → Rolle wählen (die
  CLI kann das nicht).
- Die eingeladene Person nimmt die Einladung per Mail an und meldet sich dann unter
  **https://sgkfurt.sanity.studio** an.

## Bei Google gefunden werden (SEO)

> **SEO** (Suchmaschinenoptimierung) heißt: kostenlos gut bei Google gefunden werden.
> **SEM** (Suchmaschinenmarketing) heißt: bezahlte Anzeigen. Für den Verein spielt nur
> SEO eine Rolle; Anzeigen sind nicht eingerichtet.

Was die Website automatisch für Google tut:

| Maßnahme                 | Einfach erklärt                                                                   |
| ------------------------ | --------------------------------------------------------------------------------- |
| Fertige Seiten           | Google bekommt fertigen Text, nicht eine leere Seite, die erst JavaScript füllt   |
| Titel & Beschreibung     | Jede Seite hat einen eigenen Titel und eine kurze Beschreibung (max. 160 Zeichen) |
| Offizielle Adresse       | Jede Seite nennt ihre „offizielle" Adresse, damit Google keine Duplikate sieht    |
| Link-Vorschau            | Beim Teilen erscheint eine schöne Vorschau mit Bild                               |
| Strukturierte Daten      | Google versteht: Das ist ein Sportverein, das ein Termin, das ein Artikel         |
| Inhaltsverzeichnis       | `sitemap.xml` listet alle Seiten für Google auf                                   |
| Regeln für Suchmaschinen | `robots.txt` sagt Google, was es lesen darf                                       |
| Weiterleitungen          | Alte Adressen führen zur neuen Seite – siehe nächster Abschnitt                   |
| Schnell & barrierefrei   | Zwischengespeicherte Seiten, optimierte Bilder, Alternativtexte                   |
| Eine Adresse             | `sgkfurt.de` leitet immer auf `www.sgkfurt.de` um, immer verschlüsselt (HTTPS)    |

Nach dem Livegang: Domain in der **Google Search Console** bestätigen und
`https://www.sgkfurt.de/sitemap.xml` einreichen.

## Weiterleitungen von der alten Seite

**Das Problem:** Google, Lesezeichen und Links auf anderen Seiten zeigen noch auf die
**alten Adressen**, z. B. `www.sgkfurt.de/regatta.html`. Diese Dateien gibt es auf der neuen
Seite nicht mehr. Ohne Weiterleitung sähe man **„Seite nicht gefunden"** – und Google würde
die Seite aus den Suchergebnissen werfen.

**Die Lösung:** Eine **301-Weiterleitung** ist wie ein **Nachsendeauftrag bei der Post**:
„Wohnt nicht mehr hier – dauerhaft umgezogen nach …". Der Browser springt automatisch zur
neuen Adresse, und Google überträgt das „Ansehen" (Ranking) der alten Seite auf die neue.

Mit Weiterleitung:

```mermaid
flowchart LR
  A["Besucher oder Google<br/>ruft alte Adresse auf<br/>/regatta.html"] --> N{Netlify}
  N -->|"301: dauerhaft umgezogen"| B["Neue Adresse<br/>/regatten"]
  B --> OK["✅ Seite wird angezeigt<br/>✅ Google merkt sich die neue Adresse<br/>✅ Ranking bleibt erhalten"]
```

Ohne Weiterleitung:

```mermaid
flowchart LR
  A["/regatta.html"] --> X["❌ Seite nicht gefunden (404)<br/>❌ Google löscht den Eintrag<br/>❌ Besucher ist weg"]
```

Welche Weiterleitungen es gibt:

| Alte Adresse                                                      | Neue Adresse                                     |
| ----------------------------------------------------------------- | ------------------------------------------------ |
| `/index.html`                                                     | `/`                                              |
| `/verein.html`                                                    | `/verein`                                        |
| `/vorstand.html`, `/verein/vorstand`                              | `/verein#vorstand`                               |
| `/beitraege.html`, `/kontakt.html`                                | `/mitmachen`                                     |
| `/events.html`                                                    | `/termine`                                       |
| `/regatta.html`, `/absegeln17.html`, `/ansegeln17.html`           | `/regatten`                                      |
| `/kindersegeln.html`                                              | `/jugend`                                        |
| `/ferienprogramm.html`                                            | `/jugend#ferienprogramm`                         |
| `/anleitungen.html`, `/anleitungen`                               | `/verein#anleitungen`                            |
| `/spenden.html`, `/impressum.html`, `/datenschutz.html`           | gleicher Name ohne `.html`                       |
| `/bilder.html`                                                    | `/galerie`                                       |
| `/schnuppersegeln.pdf`                                            | `/jugend`                                        |
| `/Aufbauanleitung_Laser_V2.pdf`, `/Aufbauanleitung_TigerEnte.pdf` | `/verein#anleitungen`                            |
| alte Fotoordner, z. B. `/Bilder_06_04_2025/…`                     | passende Galerie, z. B. `/galerie/ansegeln-2025` |
| alle übrigen alten Fotoordner `/Bilder_*`                         | `/galerie`                                       |
| `https://sgkfurt.de/…`                                            | `https://www.sgkfurt.de/…`                       |

Gut zu wissen:

- **301** bedeutet „dauerhaft" – nur dann überträgt Google das Ranking. Eine **302** wäre
  „vorübergehend" und würde das Ranking nicht übertragen.
- Ausprobieren: `curl -I https://www.sgkfurt.de/regatta.html` liefert `301` und
  `location: /regatten`.
- Technische Details stehen unter [Entwicklung → Weiterleitungen im Code](#weiterleitungen-im-code).

## Umzug der alten Inhalte (Migration)

Die Inhalte der alten Seite wurden nicht abgetippt, sondern von einem Skript automatisch
übernommen:

```mermaid
flowchart LR
  OLD["Alte Seite<br/>www.sgkfurt.de<br/>(.html-Dateien)"] --> SCR["Migrationsskript<br/>liest & übersetzt"]
  SCR --> ND["Inhalte<br/>(Neuigkeiten, Termine,<br/>Galerien …)"]
  SCR --> RD["Galerie-<br/>Weiterleitungen"]
  ND -->|Import| SAN[(Sanity)]
  RD -->|kopieren| WEB["Website"]
```

1. Das Skript las die alte Seite und zerlegte sie in Neuigkeiten, Termine, Regatten,
   Galerien, Vorstand, Boote, Downloads und feste Seiten; Tippfehler wurden dabei korrigiert.
2. Die Sanity-Kommandozeile importierte die Inhalte und lud Bilder und PDFs von der alten
   Seite zu Sanity hoch.
3. Danach wurden im Studio Titelbilder, Alternativtexte und Bildauswahl ergänzt.

**Die Migration ist abgeschlossen (Dezember 2026).** Das Skript wurde anschließend aus dem
Repository entfernt, damit ein erneuter Import nicht versehentlich die im Studio gepflegten
Inhalte überschreibt. Inhalte werden ab jetzt nur noch im Studio gepflegt. Bei Bedarf lässt
sich das Skript aus der Git-Historie wiederherstellen: `git checkout 6b8ed4b -- scripts`.

## So funktioniert die Website (Architektur)

```mermaid
flowchart LR
  V[Vorstand] -->|pflegt Inhalte| S[(Sanity<br/>Inhalts-Datenbank)]
  B[Besucher / Google] -->|ruft Seite auf| N[Netlify CDN]
  N -->|Seite im Zwischenspeicher:<br/>sofort ausliefern| B
  N -->|sonst| F[Netlify Function<br/>TanStack Start SSR]
  F -->|fragt Inhalte ab| S
  F -->|fertiges HTML| N
  F -->|Kontaktformular| R[Resend<br/>E-Mail-Versand]
  B -.->|anonyme Statistik| U[Umami]
```

Ein Seitenaufruf, Schritt für Schritt:

1. Ein Besucher öffnet z. B. `www.sgkfurt.de/termine`.
2. Netlify prüft, ob die Seite schon fertig im Zwischenspeicher (CDN-Cache) liegt. Wenn ja,
   kommt sie sofort zurück. Seiten bleiben **5 Minuten** frisch und werden danach im
   Hintergrund erneuert.
3. Wenn nicht, baut eine Server-Funktion die Seite: Sie holt die Termine aus Sanity und
   erzeugt daraus **fertiges HTML** (_Server-Side Rendering_, SSR).
4. Im Browser übernimmt danach React (Navigation ohne Neuladen, Bildergalerie, Formular).

Der Browser spricht **nie direkt** mit Sanity, nur der Server. Das hält die
Sicherheitsregeln (Content Security Policy) einfach, und alle Besucher teilen sich
denselben Zwischenspeicher.

## Technik (Tech-Stack)

| Bereich         | Werkzeug                                  | Wofür                                         |
| --------------- | ----------------------------------------- | --------------------------------------------- |
| Framework       | **TanStack Start** (React 19, Vite)       | Seiten bauen, Server-Rendering                |
| Routing / Daten | TanStack Router, TanStack Query           | Adressen → Seiten, Daten laden & cachen       |
| Formulare       | TanStack Form + Zod                       | Kontaktformular mit Prüfung                   |
| Styling         | Tailwind CSS v4                           | Aussehen                                      |
| Zustand         | Jotai                                     | Kleiner UI-Zustand (z. B. Menü offen)         |
| Inhalte (CMS)   | **Sanity** + Sanity Studio                | Inhalte pflegen                               |
| Hosting         | **Netlify** (CDN + Functions)             | Ausliefern, Weiterleitungen, HTTPS            |
| E-Mail          | Resend                                    | Mails aus dem Kontaktformular                 |
| Statistik       | Umami Cloud                               | Besucherzahlen ohne Cookies                   |
| Tests           | Vitest, Testing Library, Playwright + axe | Unit-, End-to-End- und Barrierefreiheitstests |
| Qualität        | ESLint, Prettier, TypeScript, Husky       | Einheitlicher, geprüfter Code                 |

## Entwicklung

Voraussetzungen: Node.js 22+ (siehe `.nvmrc`) und pnpm.

```sh
pnpm install
pnpm dev          # Website auf http://localhost:3000
pnpm dev:studio   # Sanity Studio auf http://localhost:3333
pnpm lint && pnpm typecheck && pnpm test
pnpm test:e2e     # Playwright; lokaler Chrome: PLAYWRIGHT_CHROMIUM_PATH=/pfad/zu/chrome
pnpm typegen      # Sanity-Typen nach Schemaänderungen neu erzeugen
```

- **Beispieldaten:** Ohne Sanity-Projekt-ID oder mit `SANITY_FIXTURES=true` zeigt die
  Website Beispielinhalte (`apps/web/src/sanity/fixtures.ts`) – für Entwicklung, CI und
  E2E-Tests.
- **Styleguide:** `/styleguide` zeigt Farben, Typografie und Komponenten (nicht indexiert).
- **Monorepo:** pnpm-Workspaces mit `apps/web`, `studio` und `scripts`, eine gemeinsame
  `pnpm-lock.yaml`.
- **Git-Hooks:** Husky + lint-staged formatieren und linten geänderte Dateien beim Commit.
- **CI:** GitHub Actions (`.github/workflows/ci.yml`) prüft jeden Push und jeden Pull
  Request: Format, Lint, Typen, Tests, Build und E2E.
- **Lokaler Netlify-Modus:** Das Netlify-Vite-Plugin emuliert Functions, Weiterleitungen
  und Header. Die Edge-Function-Emulation ist abgeschaltet (keine Edge Functions im Projekt,
  bricht mit Deno ≥ 2.9).

### SEO im Code

| Thema                                     | Datei                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Titel, Beschreibung, Canonical, OG        | `apps/web/src/lib/seo.ts`, `apps/web/src/lib/head.ts`                                                        |
| Strukturierte Daten (JSON-LD)             | `apps/web/src/lib/jsonLd.ts`                                                                                 |
| Sitemap & robots.txt                      | `apps/web/src/lib/sitemap.ts`, `apps/web/src/routes/sitemap[.]xml.ts`, `apps/web/src/routes/robots[.]txt.ts` |
| CDN-Cache (5 min, stale-while-revalidate) | `apps/web/src/server/cache.ts`                                                                               |

### Weiterleitungen im Code

- **Feste Weiterleitungen** (alte `.html`-Seiten, Auffangregel `/Bilder_*`, Apex → `www`)
  stehen in `apps/web/netlify.toml` unter `[[redirects]]`.
- **Galerie-Weiterleitungen** stehen in `apps/web/public/_redirects`. Die Datei erzeugt das
  (inzwischen entfernten) Migrationsskript; sie landet beim Build in `dist/client`.
- `force = true` bzw. `301!` heißt: Netlify leitet um, **auch wenn** unter der alten Adresse
  noch eine Datei läge.
- `apps/web/src/lib/redirects.test.ts` prüft, dass die Regeln vorhanden sind.

## Deployment & Releases

- **Inhalte** gehen ohne Release live: In Sanity veröffentlichen, nach spätestens 5 Minuten
  sichtbar. Für sofortige Aktualisierung kann ein Sanity-Webhook einen Netlify-Build-Hook
  auslösen.
- **Code-Releases:** Jeder Push auf `main` wird von Netlify automatisch gebaut und
  veröffentlicht. Pull Requests bekommen eine eigene Vorschau-Adresse (Deploy Preview).
- **Zurückrollen:** In Netlify unter _Deploys_ einen älteren Deploy auswählen und
  „Publish deploy" klicken.
- **Netlify-Einstellungen:** Base directory leer, **Package directory = `apps/web`**.
  Build-Befehl, Publish-Ordner, Weiterleitungen und Sicherheits-Header stehen in
  `apps/web/netlify.toml`.
- **Einrichtung** von Sanity, Netlify (Umgebungsvariablen, Domain, DNS), Resend und Umami:
  [docs/deployment.md](docs/deployment.md).

## Projektstruktur

```text
apps/web/                 Website
  netlify.toml            Build, Weiterleitungen, Sicherheits-Header
  public/_redirects       Galerie-Weiterleitungen (einmalig generiert)
  src/routes/             eine Datei = eine Seite (Adresse)
  src/components/         wiederverwendbare Bausteine, nach Thema sortiert
  src/server/             Server-Funktionen: Inhalte laden, Kontaktformular, Cache
  src/sanity/             Sanity-Client, Abfragen (GROQ), Beispieldaten
  src/lib/                Hilfsfunktionen: SEO, JSON-LD, Sitemap, Datum, IBAN …
  e2e/                    Playwright-Tests
studio/                   Sanity Studio
  schemaTypes/            Aufbau der Inhalte (welche Felder ein Termin hat usw.)
  structure.ts            Menü im Studio
docs/deployment.md        Einrichtung von Sanity, Netlify, Resend, Umami
.github/workflows/ci.yml  Automatische Prüfungen
```
