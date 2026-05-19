## 1. Produktüberblick
Eine moderne, responsive One-Pager-Web-App im Stil von spahr.digital für die Vorstellung der Familie, ihrer Hobbys und Haustiere. Fokus: klare Navigation, starke Bildwirkung, schnell erfassbare Profile und angenehmes Leseerlebnis.

## 2. Kernfunktionen

### 2.1 Nutzerrollen
Nicht erforderlich (öffentliche Website, keine Anmeldung).

### 2.2 Funktionsmodule
1. **Start (Hero)**: großflächiges Titelbild, Standort/Untertitel, schnelle Sprunglinks.
2. **Über uns**: einführender Textblock, ggf. kurze Highlights (Hobbys/Interessen).
3. **Übersicht Profile**: Raster mit Profilkarten (Familienmitglieder + Haustiere) inkl. Bild, Name, Geburtsdatum; Filter/Segmentierung (Personen / Haustiere / Erinnerung).
4. **Profil-Details (Modal/Drawer)**: Detailtext, Galerie, Links (z. B. Gemeinden), Stichworte/Tags.
5. **Impressum & Rechtliches**: Verantwortlichkeit, Anschrift, Kontakt (mailto), Telefon, Tools/Quellen, Gewährleistung, Datenschutz.
6. **Footer**: Copyright, komprimierte Links.

### 2.3 Seitendetails
| Seite | Modul | Funktionsbeschreibung |
|------|-------|------------------------|
| One-Pager | Sticky Navigation | Fixe Top-Navigation, Scroll-Spy (aktiver Menüpunkt), Smooth-Scroll zu Sektionen |
| One-Pager | Hero | Full-bleed Bild/Gradient-Overlay, Titel/Untertitel, Sprunglinks, dezente Scroll-Indikation |
| One-Pager | Über uns | Lesefreundlicher Textsatz, typografische Hierarchie, optionaler „Highlights“-Block |
| One-Pager | Profilübersicht | Kartenraster, Segment-Tabs (Personen/Haustiere/Erinnerung), Tastaturbedienbarkeit |
| One-Pager | Profil-Modal | Öffnen per Klick/Enter, Schließen per ESC/Overlay, Fokus-Management, Galerie/Carousel |
| One-Pager | Impressum/Datenschutz | Strukturierte Abschnitte, gut scannbar, mailto/tel Links |

## 3. Kernprozesse
Haupt-Flow: Nutzer*in landet auf der Seite, navigiert per Sticky-Menü oder scrollt, öffnet Profile für Details, springt zu Impressum/Datenschutz, nutzt externe Links.

```mermaid
flowchart TD
  A["Start (Hero)"] --> B["Scroll / Navigation wählen"]
  B --> C["Sektion: Über uns"]
  B --> D["Sektion: Profile (Übersicht)"]
  D --> E["Profil öffnen (Modal)"]
  E --> F["Galerie ansehen / Links öffnen"]
  F --> D
  B --> G["Sektion: Impressum & Rechtliches"]
```

## 4. User Interface Design

### 4.1 Designstil
- Primärfarben: dunkle Navigation (Anthrazit) + Akzent in Petrol/Türkis, helle Inhaltsflächen
- Typografie: markante Display-Schrift für Überschriften + gut lesbare Serif/Sans für Fließtext (Desktop-first)
- Layout: großzügige Weißräume, klare Sektionen, Profilbilder kreisförmig, Karten mit subtilen Schatten
- Interaktion: sanfte Motion (Fade/Slide), klare Fokuszustände, Modal mit weichem Overlay

### 4.2 Seiten-UI-Übersicht
| Seite | Modul | UI-Elemente |
|------|-------|-------------|
| One-Pager | Navigation | Sticky-Leiste, aktive Zustände, Sprunglinks, responsive Menü-Darstellung |
| One-Pager | Hero | Hintergrundbild, Gradient/Blur-Overlay, Headline-Stack, Kurzlinks |
| One-Pager | Profile | Segment-Tabs, Kartenraster, Kreis-Avatare, Datum, Microcopy |
| One-Pager | Profil-Modal | Titel, Meta (Geburtsdatum/Rasse), Tags, Galerie, externe Links |
| One-Pager | Rechtliches | Accordion/Abschnittsblöcke, Kontaktlinks, Tool-Liste |

### 4.3 Responsiveness
- Desktop-first, ab 1024px großzügiges Grid
- Tablet: 2-spaltig, Modal als Drawer möglich
- Mobile: 1-spaltig, Navigation kompakt, Touch-Optimierung (größere Targets)

## 5. Inhalte & Assets
- Texte: werden aus der bestehenden Website übernommen und in der App als Content-Daten gepflegt.
- Bilder: werden als eigene Bilder bereitgestellt; die App soll ein klares Austausch-Pattern haben (z. B. Ablage in `/public/images` + Referenzen in einer Datendatei).
