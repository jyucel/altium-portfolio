# Altium Portfolio

Statisk webbsida som ger överblick över alla Altium-projekt. Ligger på GitHub Pages.

Live: `https://jyucel.github.io/altium-portfolio/`

## Struktur

```
altium-portfolio/
├── index.html           Huvudsidan
├── style.css            Design (dark/light-läge, responsiv)
├── script.js            Sortering, filter, sök
├── projects.json        Metadata för alla projekt (redigeras manuellt)
└── projects/            Kopior av exports från Altium
    ├── eda-amtr-p008/
    │   ├── preview.png       PCB 3D-render eller schematic
    │   ├── schematic.pdf     Schema som PDF
    │   └── bom.csv           Komponentlista
    └── ...
```

## Setup

### 1. Skapa repo på GitHub

```bash
cd "/mnt/c/Users/JohnYucel/OneDrive - Yucel/Projects/altium/altium-portfolio"
git init
git branch -m main
git add -A
git commit -m "Initial portfolio site"
gh repo create altium-portfolio --public --description "Amtronic Altium project portfolio"
git remote add origin https://github.com/jyucel/altium-portfolio.git
git push -u origin main
```

Notera `--public` — GitHub Pages kräver public repo (om du inte har GitHub Pro).

### 2. Aktivera GitHub Pages

I browsern:

1. Gå till `https://github.com/jyucel/altium-portfolio/settings/pages`
2. Under "Source": välj `Deploy from a branch`
3. Branch: `main`, folder: `/ (root)`
4. Save
5. Vänta 1-2 minuter, ladda sedan `https://jyucel.github.io/altium-portfolio/`

## Uppdatera portfolio

### Lägga till/uppdatera ett projekt

**1. Redigera `projects.json`** — lägg till eller uppdatera projektet.

**2. Exportera från Altium** (för varje projekt du vill visa):

- **PDF av schematic**: `File → Smart PDF` → spara som `schematic.pdf`
- **PNG-preview**: 
  - PCB: Öppna PcbDoc, växla till 3D-vy, skärmdump eller `Tools → Export → Image`
  - Eller schematic: skärmdump av översikts-vy
- **BOM**: `Reports → Bill of Materials` → export CSV → spara som `bom.csv`

**3. Kopiera filerna** till rätt mapp:

```bash
mkdir -p projects/eda-amtr-p008
cp "/path/till/schematic.pdf" projects/eda-amtr-p008/
cp "/path/till/preview.png" projects/eda-amtr-p008/
cp "/path/till/bom.csv" projects/eda-amtr-p008/
```

**4. Uppdatera projects.json** — sätt `hasThumbnail`, `hasSchematic`, `hasBom` till `true`.

**5. Committa och pusha:**

```bash
git add -A
git commit -m "Add exports for eda-amtr-p008"
git push
```

Sidan uppdateras automatiskt inom 30 sekunder.

## projects.json — fältbeskrivning

```json
{
  "slug": "eda-amtr-p008",           // matchar mapp under projects/
  "name": "AMTR P008",                // visningsnamn
  "description": "...",               // kort beskrivning
  "category": "amtronic",             // amtronic | kame | ovrigt | test
  "revision": "Rev 1.0",              // valfritt
  "lastModified": "2026-07-16",       // ISO-datum
  "github": "https://...",            // valfritt, länk till projekt-repo
  "hasThumbnail": true,               // finns preview.png?
  "hasSchematic": true,               // finns schematic.pdf?
  "hasBom": true                      // finns bom.csv?
}
```

## Framtida förbättringar

- Automatisk generering av projects.json från GitHub API + git-metadata
- OutJob-template i Altium som exporterar allt på en klick
- Detaljsidor per projekt med interaktiv PCB-viewer
- Sök i BOM över alla projekt (hitta vart en specifik komponent används)
