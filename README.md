# Badsanierung – Aufnahme & Planung (Firma Meinhard)

Eine Progressive Web App (PWA) für die vollständige Vor-Ort-Aufnahme und Planung von Badsanierungsprojekten. Entwickelt für den Einsatz auf dem iPad/iPhone auf der Baustelle – funktioniert auch ohne Internetverbindung. Alle Daten bleiben lokal auf dem Gerät, kein Cloud-Dienst erforderlich.

---

## Features

- **Kundendaten** mit Kontaktfeldern (Telefon, E-Mail, Bearbeiter), Adresse und Auftragsnummer
- **Aufnahme-Tab** für die strukturierte Vor-Ort-Aufnahme (Raum & Objekt, Bestand Sanitär, Leitungen & Zustand, geplante Arbeiten, Notizen) – alle Felder optional
- **Checkliste** mit 11 Positionen (WC-Modul, Waschbecken, Duschtasse, Duscharmatur, Montagerahmen, Badewanne, Wannenarmatur, Rohrleitungen, Bauschutt, Stunden, Fahrzeug)
- **Grundriss-Editor** mit maßstabsgetreuem Raumplan und platzierbaren Symbolen (WC, Waschbecken, Wanne, Dusche, Bidet, Schrank, Waschmaschine, Tür)
- **Objekt-Duplizierung** im Grundriss per Knopfdruck
- **Zusammenfassung** aller erfassten Daten auf einen Blick
- **PDF-Export / Drucken** mit Kundendaten, Grundriss, Aufnahme und Unterschriftsfeldern
- **Mehrere Projekte** gleichzeitig verwalten, nach letzter Änderung sortiert
- **JSON-Export / -Import** für Backup und Büro-Übergabe
- **Offline-fähig** – vollständig nutzbar ohne Internet
- **Installierbar als PWA** – Icon auf dem Homescreen wie eine native App
- **Automatisches Update** – beim Erscheinen einer neuen Version erscheint ein Banner
- **Datenschutz-Hinweis** – einmalige Anzeige beim ersten Start

---

## Bedienung auf dem iPad (Touch-Gesten)

### Allgemein

- **Tippen** auf einen Tab → Tab-Wechsel
- **Tippen** auf eine Akkordeon-Karte → Karte aufklappen/zuklappen
- **Tippen** in ein Eingabefeld → Tastatur erscheint, direkt ausfüllen
- **Wischen** innerhalb der Tab-Leiste → weitere Tabs sichtbar machen

### Grundriss

- **Tippen** auf ein Symbol → Symbol auswählen (Bearbeitungsleiste erscheint)
- **Tippen** auf leere Fläche → Auswahl aufheben
- **Tippen & Ziehen** auf ein Symbol → Symbol verschieben
- **Doppeltippen** auf ein Symbol → Symbol um 90° drehen
- **Gedrückt halten** (ca. 0,6 Sekunden) → Symbol löschen (mit Bestätigung)
- **Loslassen nahe einer Wand** → Symbol rastet automatisch an die Wand

---

## Bedienung am Desktop

### Grundriss

- **Klicken** auf ein Symbol → auswählen
- **Doppelklicken** → 90° drehen
- **Rechtsklick** → Symbol sofort löschen
- **Pfeiltasten** → ausgewähltes Symbol 1 cm verschieben
- **Shift + Pfeiltasten** → 10 cm verschieben
- **Entf / Backspace** → ausgewähltes Symbol löschen

---

## Lokale Nutzung (ohne Server)

Doppelklick auf `index.html` genügt. Die App läuft vollständig im Browser. Checkliste, Aufnahme und Grundriss sind sofort nutzbar.

**Einschränkungen ohne HTTPS:** Kein Service Worker, keine PWA-Installation auf dem Homescreen, kein Offline-Modus auf dem Mobilgerät. Für lokale Tests am Desktop ist das unerheblich.

---

## Installation via GitHub Pages (Schritt für Schritt)

1. Account auf [github.com](https://github.com) anlegen (falls noch nicht vorhanden)
2. Neues Repository anlegen, z.B. `badsanierung` (Sichtbarkeit: Public)
3. Alle Dateien aus diesem Ordner in das Repository hochladen (per Drag-and-Drop im GitHub-Browser)
4. Im Repository auf **Settings → Pages** gehen
5. Unter **Source**: „Deploy from a branch" wählen, Branch „main", Ordner „/ (root)" → **Save**
6. Nach 1–2 Minuten ist die App erreichbar unter:
   `https://DEIN-USERNAME.github.io/badsanierung/`

### Variante: Eigener Webspace (FTP/SFTP)

1. Alle Dateien per FTP in einen Ordner hochladen, z.B. `bad/`
2. Aufrufen unter `https://deine-domain.de/bad/`
3. Wichtig: Die Seite **muss über HTTPS** erreichbar sein (sonst kein PWA-Install, kein Offline-Modus)

---

## PWA Installation auf iPad / iPhone

1. App-URL im **Safari** öffnen (Chrome auf iOS unterstützt PWA-Installation nicht)
2. Teilen-Symbol (Quadrat mit Pfeil nach oben) antippen
3. „Zum Home-Bildschirm" wählen → Namen bestätigen → „Hinzufügen"
4. Beim ersten Start werden alle Dateien gecacht
5. Ab jetzt als eigenständige App vom Homescreen starten – auch ohne Internet

---

## Datensicherung

Die App speichert alle Daten im `localStorage` des Browsers. Das bedeutet:

- Daten gehen verloren, wenn der Browser-Cache oder die App-Daten gelöscht werden
- **Empfehlung:** Regelmäßig „Als JSON exportieren" in der Zusammenfassung nutzen und die Datei sicher ablegen
- JSON-Dateien können über „JSON importieren" im Projekte-Dialog wieder eingelesen werden
- Ideal für die Übergabe ans Büro: JSON-Datei per E-Mail oder AirDrop senden

---

## Datenschutz

Alle Eingaben werden ausschließlich lokal im Browser (localStorage) gespeichert. Es werden **keinerlei Daten** an einen Server übertragen. Die App funktioniert vollständig ohne Internetverbindung. Es gibt keine Nutzerkonten, kein Tracking und keine externe Abhängigkeit außer dem optionalen Hosting über GitHub Pages.

---

## Projektstruktur

| Datei | Zweck |
|---|---|
| `index.html` | Komplette UI (HTML + CSS + Inline-Skripte für SW-Registrierung und Datenschutz-Hinweis) |
| `app.js` | Gesamte Anwendungslogik (Datenschema, Rendering, Canvas, PDF-Export, Projektverwaltung) |
| `sw.js` | Service Worker – Network-first für HTML/JS/CSS, Cache-first für Bilder, Update-Benachrichtigung |
| `manifest.json` | PWA-Manifest (Name, Icons, Theme-Farbe, Display-Modus) |
| `icon-192.png` | App-Icon 192×192 px (Homescreen, Android) |
| `icon-512.png` | App-Icon 512×512 px (Splash, iOS) |

Alle Dateien gehören in **denselben Ordner** (keine Unterordner nötig).

---

## Weiterentwicklung / Geplantes

- Fotodokumentation (Bilder direkt aus Kamera per `<input type="file">` aufnehmen und im Projekt speichern)
- Offline-Karte / Lageplan einbinden
- Materialliste mit Mengenberechnung
- Angebots-Vorlage direkt aus den erfassten Daten generieren
- Synchronisation zwischen Geräten via WebDAV oder iCloud Drive (optional)
- Dark-Mode-Toggle per Schalter (aktuell folgt die App dem System-Setting)

---

## Entwicklungshinweise

### Cache-Version nach Änderungen bumpen

Wenn `sw.js`, `index.html` oder `app.js` geändert werden, muss der Cache-Name in `sw.js` erhöht werden (z.B. von `badapp-v4` auf `badapp-v5`). Sonst erhalten Nutzer mit installierter PWA nicht automatisch die neue Version.

### Lokalen Entwicklungsserver starten (optional, für SW-Tests)

```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .
```

Dann im Browser `http://localhost:8080` aufrufen. Der Service Worker registriert sich nur bei `localhost` oder HTTPS.

### Daten im Browser zurücksetzen (Entwicklung)

In den Browser-DevTools → Application → Local Storage → Eintrag `badapp-data-v1` löschen.
