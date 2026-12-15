# Stitch brief — portfolio redesign

Paste the main prompt into Google Stitch, then refine with the follow-ups. The direction is deliberate: warm editorial, matching the E-Vuze design language (canvas `#FBF8F3`, ink `#1B211C`, action `#1F5D4C`, Fraunces + Inter) so the portfolio looks like the person who built that product.

## Main prompt (paste this first)

```
Design a modern personal portfolio website for Robert Tony Mitali Niyonkuru, a software engineer based in Kigali, Rwanda. The vibe is warm editorial minimalism — a printed technical journal, not a generic dark developer template. Canvas #FBF8F3, ink text #1B211C, muted #5B6670, hairline rules #E6E1D6, deep green accent #1F5D4C for primary actions and links, and a small clay highlight #B4552D for status. Headings in Fraunces (serif), body in Inter (sans). Generous whitespace, 12px card radius, 1px borders, whisper-light shadows. No gradients, no glassmorphism, no neon, no stock photos, no skill percentage bars, no typewriter animation, no animated counters, no floating badges around the portrait.

DESKTOP 1440, MOBILE 390.

1. TOP BAR — monogram "RM" in a square; links Work · About · Contact; a "Résumé ↓" outlined button on the right. Sticky, hairline bottom border.

2. HERO — eyebrow "SOFTWARE ENGINEER · KIGALI, RWANDA" in tracked uppercase. Serif headline: "I build software that makes healthcare and robotics work." One sentence below: "I'm Robert Niyonkuru, an engineering student at African Leadership University. I've spent the last year building E-Vuze, a healthcare access platform, and operations tools for a robotics company." A small green pill "Available for internships · 2026" with a dot. Two buttons: "See selected work" (solid green) and "Get in touch" (ghost). On the right, a single framed portrait photo (4:5) with a thin caption line underneath — the name and role — no decorative icons over it.

3. SELECTED WORK — section label "SELECTED WORK" with a hairline and a count "03 projects". Three wide cards stacked, each: a screenshot area (16:10, soft border, caption), project name in Fraunces, a one-line outcome in ink, then a row of tech chips and the year, and an arrow link. Projects:
   • E-Vuze — "Healthcare access for Rwanda: find medicine in stock nearby, book hospital appointments, manage pharmacy stock." Chips: Next.js, TypeScript, NestJS, Prisma, PostgreSQL, Leaflet. 2025–2026.
   • SmartFarm — "An AI agritech assistant: plant disease detection, soil fertility scoring, harvest yield prediction and weather-based farming advice." Chips: Next.js, TypeScript, AI APIs. 2026.
   • MTEAS — "Voice-triggered emergency assistance for hands-free use: clap and keyword wake detection, offline speech recognition, spoken feedback." Chips: Python, FastAPI, PostgreSQL, PyQt6. 2026.

4. ABOUT STRIP — a two-column band: left, a short paragraph about building end-to-end systems and caring about the interface; right, a facts list with hairline dividers: Based in Kigali · BSc Software Engineering, ALU · Focus: web platforms, tooling, applied ML. Below, a single row of tool names (not progress bars): TypeScript, Next.js, React, Node.js, Express, NestJS, Python, PostgreSQL, Prisma, Flutter, Docker, Playwright, Git, Linux.

5. CONTACT — big serif "Let's build something." Email tonyquano98@gmail.com as a large link, then GitHub, LinkedIn, and a small "Kigali · UTC+2" note. Footer: name, year 2026, "Built with care in Kigali".

Use real text hierarchy (h1 once, h2 per section), visible focus rings, 44px touch targets, and empty states that invite action rather than placeholders. Everything must survive at 390px wide without horizontal scroll.
```

## Follow-ups (send after the first result)

**Projects index**
```
Design the full Projects page in the same system: a page header with the serif title "Work", a one-line intro, then the same cards as the home page but with filter chips (All · Web platforms · Tooling · Applied ML) and a closing line "End of selected work · 3 of 3". Keep the hairline rules and Fraunces headings.
```

**Case study page (E-Vuze)**
```
Design a single case-study page for E-Vuze: header with eyebrow "CASE STUDY", serif title, role and year in a facts row; then sections — The problem (3 short paragraphs), What I built (a list of three capabilities with small screenshots), The stack (a clean spec table: Frontend / Backend / Data / Maps / Testing), What I learned (3 bullets). End with a link to the next project. Calm, editorial, lots of whitespace.
```

**About page**
```
Design an About page: a serif "Hi, I'm Robert." opener, a portrait, a short narrative (3 paragraphs max), an experience timeline with 3 entries (Verlet Robotics, E-Vuze, ALU), and a "Now" card listing what I'm learning and building this month. Same hairline rules, no icons in circles.
```

**Contact refinement**
```
Simplify the contact section into a single centred block: serif headline "Let's build something.", a large email link, three inline social links with underlines on hover, and a copy-email button with a "Copied" state. No contact form — the site is static.
```

## Content that must change when the design lands

| Old | New |
|---|---|
| "2 Years Experience / 15 Projects / 8 Technologies" counters | Remove. Replace with 3 real projects and a facts row |
| "Software Engineer & Front-End Developer" | "Software Engineer" with a focus line |
| Typed-text animation on every heading | Plain Fraunces headings; the animation is dated and hurts scanability |
| Skill percentage bars (HTML 95%, CSS 90%…) | Grouped tool list — bars are an impostor signal |
| Only 2 projects (Front End Summative, E-Vuze "In Development") | E-Vuze, SmartFarm, MTEAS — with real status and links |
| Verlet Robotics as a project card | **Removed — NDA.** Employer named once in About/Experience with a generic description and no screenshots |
| Experience: only ALU + freelance | Add Verlet Robotics and the E-Vuze work |
| `href="www.linkedin.com/..."` (no scheme, dead) | Fixed to `https://…` |
| © 2025 | © 2026 (fixed) |

## Note on the current repo

Static HTML/CSS/JS (`index.html`, `styles.css`, `script.js`), deployed from GitHub `Dantwalig/portfolio_tony_robert` → Netlify `tonymitali.netlify.app`. Stitch exports HTML/CSS, so the output can replace these three files directly.


## Delivered (15 Dec 2026)

Built into the repo from the Stitch output with the real portrait, honest project statuses, NDA-safe copy, and motion:

- `index.html`, `work.html`, `about.html`, `work/e-vuze.html`
- `assets/css/site.css` (tokens + layout + reveal/hover motion), `assets/js/site.js` (scroll reveal, filters, copy email, active nav)
- `assets/img/` portrait and E-Vuze screens; SmartFarm uses a typographic cover because no honest screenshot exists

Deployed from `RobertNiyonkuru98/portfolio` (own repo). `upstream` still points at the original template repo; **never push there**.
