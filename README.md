# Altium Portfolio

Enkel översiktssida för Altium-projekt. Live: `https://jyucel.github.io/altium-portfolio/`

## Så här funkar det

Sidan hittar projekt automatiskt genom att scanna `projects/`-mappen (via GitHub Action).
För varje projekt visar den alla PNG-bilder i mappen + text från `info.md`.

## Lägga till ett projekt

1. Skapa mapp: `projects/eda-amtr-XXXX/`
2. Kopiera in bilder (namn spelar ingen roll — alla PNG:er visas)
3. Skapa `info.md` med titel och beskrivning
4. Committa och pusha

Sidan uppdateras automatiskt (30 sekunder efter push).

## info.md format

```markdown
# AMTR P008 — Gym Workout Timer

Kort beskrivning av projektet.

**Status:** Rev 1.0
**PCB:** 4-lager
```

Första `# rubriken` blir titel. Resten är fri text (Markdown-formatering funkar).

## Setup (första gången)

```bash
cd altium-portfolio
git init
git branch -m main
git add -A
git commit -m "Initial portfolio"
gh repo create altium-portfolio --public --description "Amtronic Altium projects"
git remote add origin https://github.com/jyucel/altium-portfolio.git
git push -u origin main
```

### Aktivera GitHub Pages

1. Gå till `https://github.com/jyucel/altium-portfolio/settings/pages`
2. Source: **Deploy from a branch**
3. Branch: `main`, folder: `/ (root)`
4. Save

### Aktivera GitHub Actions

Redan konfigurerad i `.github/workflows/manifest.yml`. Ingen extra setup.

Första gången manifest.json genereras automatiskt vid push.
