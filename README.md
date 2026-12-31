# Robert Niyonkuru — portfolio

Warm editorial portfolio built with Astro. Static output, no server.

```
src/pages/        home, work, about, E-Vuze case study
src/layouts/      shared head, header and footer
src/components/   project cards and the GitHub list
src/data/         committed GitHub snapshot
public/           portrait, screenshots, résumé
```

## Run locally

```bash
npm ci
npm run dev       # http://localhost:4321
npm test          # builds, then runs Playwright
npm run github    # refresh the GitHub snapshot, then commit it
npm run resume    # rebuild the résumé PDF from resume/resume.html
```

## Deploy

Vercel detects Astro (`vercel.json`): build `astro build`, output `dist`.
