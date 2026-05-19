## 1. Architekturdesign

```mermaid
flowchart TB
  U["Nutzer*in (Browser)"] --> FE["Frontend (React SPA)"]
  FE --> UI["UI (Sektionen, Karten, Modal)"]
  FE --> DATA["Content-Daten (lokal: TS/JSON)"]
  FE --> ASSETS["Assets (Bilder in /public)"]
  FE --> EXT["Externe Links (mailto/tel/URLs)"]
```

## 2. Technologiebeschreibung
- Frontend: React@18 + TypeScript + vite
- Styling: tailwindcss@3 (Utility-first, Design Tokens via CSS-Variablen/Tailwind-Theme)
- State: lokaler UI-State (Modal offen, Filter), keine globale State-Library
- Datenhaltung: statische Content-Daten (TS/JSON) im Repo, keine Datenbank
- Backend: keines

## 3. Routen-Definitionen
| Route | Zweck |
|-------|------|
| / | One-Pager mit Sektionen (Hero, Über uns, Profile, Impressum/Datenschutz) |

## 4. API-Definitionen
Keine (rein statische App).

## 5. Datenmodell

### 5.1 Datenmodell-Definition
```mermaid
erDiagram
  PROFILE ||--o{ GALLERY_IMAGE : "hat"
  PROFILE {
    string id
    string typ
    string name
    string geburtsdatum
    string subtitle
    string beschreibung
    string avatarSrc
  }
  GALLERY_IMAGE {
    string id
    string profileId
    string src
    string alt
  }
```

### 5.2 Typen (TypeScript)
- `ProfileTyp`: `"person" | "haustier" | "erinnerung"`
- `Profile`: Kernobjekt für Karten und Detailansicht
- `GalleryImage`: Bilder pro Profil (optional)

## 6. Projektstruktur (Vorschlag)
- `src/`
  - `app/` (Layout, Sektionen, Navigation)
  - `components/` (Card, Modal, Tabs, SectionHeader)
  - `content/` (Profile-Daten, Links, Rechtstexte)
  - `styles/` (Tailwind, globale Tokens)
- `public/images/` (vom Nutzer gelieferte Bilder)

## 7. Nicht-funktionale Anforderungen
- Performance: schnelle First Paint, Bilder lazy-load, moderne Bildformate bevorzugt
- Accessibility: sinnvolle Überschriftenhierarchie, Fokus-Management im Modal, Tastaturbedienbarkeit, ausreichende Kontraste
- Maintainability: Inhalte über strukturierte Datendateien pflegen, ohne UI-Code anzufassen
