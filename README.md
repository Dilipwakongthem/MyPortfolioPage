# Portfolio

My personal portfolio site. Plain HTML, CSS and JavaScript with no build step.

## Run it locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Adding game images

Put images in `assets/games/` using the file names in `assets/games/README.md`.
`.webp`, `.png` and `.jpg` all work. If an image is missing, the card shows a coloured placeholder instead.

Your own photo goes in `assets/me.jpg` (or `.png` / `.webp`). It replaces the "WD" box on the player card.

Images in the "In development" section are blurred and covered automatically, but only add screenshots of unannounced games if your NDA allows it.

## Deploy

Works on Vercel or GitHub Pages as-is. Point either one at the repo root.
