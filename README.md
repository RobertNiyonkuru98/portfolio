# Robert Niyonkuru — portfolio

Live at https://portfoliotonyrobert.vercel.app

A dark, mobile-first portfolio built with Astro. Static output, no server.

- A case study for each featured project, with a "how it works" diagram
- A list of public GitHub repositories from a committed snapshot, with search and language filter
- Effects from [React Bits](https://reactbits.dev), off on phones and for reduced motion, with a pause button
  ([licence](src/components/REACT-BITS-LICENSE.md))

```
src/pages/        home, work, about, case studies, 404
src/layouts/      shared head, header and footer; case study layout
src/components/   project cards, diagram, GitHub list, effects
src/data/         project list and GitHub snapshot
src/styles/       site.css (colours, layout), tailwind.css
public/           icons, share image, screenshots, résumé
tests/            Playwright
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

Vercel builds every branch as a preview; `main` is the live site.
