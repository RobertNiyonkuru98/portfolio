# Robert Niyonkuru — portfolio

Warm editorial portfolio: static HTML, CSS and a little JS. No build step.

```
index.html          hero, selected work, what I do, about strip, contact
work.html           all projects with filter chips
about.html          bio, experience timeline, now
work/e-vuze.html    E-Vuze case study
assets/css/site.css tokens + layout + motion
assets/js/site.js   reveal on scroll, filters, copy-email, active nav
assets/img/         portrait and project media
docs/               design brief and notes
```

## Run locally

```bash
python -m http.server 8089 --bind 127.0.0.1
# open http://127.0.0.1:8089/
```

## Deploy

Static, so Vercel needs no build command.

```bash
npx vercel login        # once
npx vercel --prod       # deploy from the repo root
```

Or import the repo at <https://vercel.com/new> — Framework preset: **Other**, build command empty, output directory `.`.

`vercel.json` only sets cache headers for `/assets/*` and basic security headers.
