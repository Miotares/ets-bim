# Portfolio BIM-Manager — „DATUM / Schwarzplan"

Eine moderne, einseitige Portfolio-/Profilseite für einen **BIM-Manager / BIM-Gesamt­koordinator** (Architektur- & Bauwesen, AEC). Strikt monochrom (warmes Papier-Schwarz-Weiß) mit **einer** Redline-Akzentfarbe, im **Light- und Dark-Mode**, inszeniert als technisches Planwerk („Reinzeichnung") mit dezenten BIM-Anspielungen.

> **Hinweis:** Alle Inhalte sind **fiktive Mock-Daten** (Persona „Tobias Brennecke", Projekte, Publikationen). Erster Entwurf zum Befüllen mit echten Daten.

---

## Öffnen

Kein Build-Schritt, keine Abhängigkeiten. Einfach **`index.html` im Browser öffnen** (Doppelklick).

Optional ein lokaler Server (z. B. für saubere Pfade):
```bash
python3 -m http.server 8000   # dann http://localhost:8000 öffnen
```

## Dateistruktur

```
ets-bim/
├─ index.html        # Grundgerüst (Header, Sektions-Container, Footer)
├─ css/styles.css    # komplettes Design-System (Tokens, Light/Dark, Komponenten)
└─ js/
   ├─ data.js        # ⟵ EINZIGE Datenquelle: hier Inhalte bearbeiten
   └─ app.js         # rendert die Sektionen aus data.js + Interaktionen
```

## Inhalte anpassen

Alle Texte stehen in **`js/data.js`** im Objekt `window.SITE`:

- `persona` — Name, Titel, Tagline, Kontakt, Bio, Kennzahlen, Sprachen, Social-Links
- `skills` — Kategorien mit Items (`level` = 1–5)
- `publications` — Publikationen/Vorträge (`type`, `venue`, `year`, `abstract`, `tags`, `href`)
- `projects` — Projekte (Beiträge, BIM-Leistungen, Tools, Ergebnisse, Tags)
- `sections` / `meta` — Reihenfolge, Blatt-Codes, Plankopf-Angaben

Nach dem Speichern Seite neu laden — fertig. Die Reihenfolge der Sektionen ergibt sich aus `SITE.sections`.

## Design-System (Kurzfassung)

| | Light („Papier") | Dark („Nachtrender") |
|---|---|---|
| Hintergrund | `#F6F5F1` | `#0C0B09` |
| Text | `#14140F` | `#ECE8E0` |
| Akzent (Redline) | `#B5392A` | `#E0553F` |

- **Schriften:** Space Grotesk (Display), Inter (Fließtext), IBM Plex Mono (Metadaten/Bemaßung) — via Google Fonts.
- **Akzentregel:** Rot erscheint nur, wo etwas *aktiv, geprüft oder ein „Clash"* ist (aktive Navigation, Hover, Clash-Knoten, Schlüssel­zahlen).
- Farben/Maße zentral als CSS-Custom-Properties in `:root` bzw. `[data-theme="dark"]`.

## Features

- 🌗 **Dark/Light-Toggle** (Modell ↔ Papier), Auswahl wird in `localStorage` gespeichert; folgt initial der System­einstellung.
- 🧭 **Achsraster-Scroll-Spy** links (eingekreiste Achsbuchstaben A–F) + Höhenkoten-Lineal als Scroll-Fortschritt (ab ≥ 1280 px).
- ✛ **Cursor-Fadenkreuz** mit Live-X/Y-Koordinaten (nur Desktop/Maus).
- 📐 **Isometrische Massenstudien** je Projekt (in SVG generiert) und im Hero.
- 🗂 **Sortierbares Publikations-Register** (nach Nr./Jahr/Typ), aufklappbare Abstracts.
- 🧱 **Aufklappbare Projektkarten** mit vollem BIM-Leistungsumfang.
- 🔴 **Clash-Netzwerk** als Kontaktgrafik (ein pulsierender „Clash"-Knoten).
- ⌨️ Taste **`G`** blendet ein CAD-Layout-Raster ein/aus.
- ♿ Respektiert `prefers-reduced-motion`, Tastatur­fokus (gestrichelte CAD-Auswahl), funktioniert auch ohne JavaScript (Inhalte bleiben sichtbar).

## Nächste Schritte (Ideen)

- Echte Inhalte/Projektbilder einsetzen (Plate-SVG ggf. durch Fotos ersetzen)
- Eigene Domain + Deployment (statisch hostbar, z. B. Netlify/Vercel/GitHub Pages)
- Optional: Lebenslauf-PDF-Download, Sprachumschaltung DE/EN, Kontaktformular
```
