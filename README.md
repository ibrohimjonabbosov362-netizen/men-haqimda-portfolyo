# Ibrohimjon Abbosov — Portfolio

Personal frontend developer portfolio: dark/light styles, particle background, 3D dot globe,
working terminal, EN/UZ language switch, custom cursor and scroll animations.
Pure HTML, CSS and JavaScript — no build step, no dependencies.

## Structure

```
index.html
css/style.css
js/main.js
images/ibrohimjon.webp
```

## Run locally

Open `index.html` in a browser, or run a local server:

```bash
npx serve .
```

## Deploy

**GitHub Pages:** repo → Settings → Pages → Branch `main` / root → Save.
**Vercel / Netlify:** import the repo, no build command needed.

## Edit

- Text and projects: `index.html` (Uzbek translations are in `data-u` attributes).
- Color styles: `PALS` array in `js/main.js`.
- Add a project: copy the `<article class="proj">` block in `index.html`.
- Terminal commands: `CMD` object in `js/main.js`.
