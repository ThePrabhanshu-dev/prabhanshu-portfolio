# Prabhanshu Shukla — Portfolio

Editorial / paper-scrapbook developer portfolio for **Prabhanshu Shukla (Prabhu)**, a Full-Stack .NET Developer based in India.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, Lucide and Simple Icons. The site is fully static, deploys free to GitHub Pages, and has no runtime secrets or backend dependencies.

### Design language

The visual system is an **editorial paper collage** — warm off-white stock, hard-edged cards, corner brackets, handwritten script accents over giant display headings and a floating pill navigation, rather than the neon glassmorphism of a typical dev portfolio.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f7f5f0` | Page background (warm off-white stock) |
| `--paper-card` | `#ffffff` | Card / panel surfaces |
| `--ink` | `#141414` | Primary text |
| `--ink-dim` / `--ink-muted` | `#55534c` / `#7a776e` | Secondary and tertiary text |
| `--lilac` / `--lilac-deep` | `#e0b9e2` / `#b487b8` | Primary accent (nav pill, CTAs, selection) |
| `--lime` / `--lime-ink` | `#e6f29a` / `#4b5110` | Secondary accent (highlight chips) |
| `--forest` / `--forest-soft` | `#0d1f0d` / `#2e5c3a` | Footer and wordmark |
| `--rule` / `--rule-soft` | hairline borders | Card and grid rules |

Typography: **Archivo** (display, 400–800), **DM Sans** (body), **Homemade Apple** (script accents), **JetBrains Mono** (code / labels).

A **dark editorial variant** is included and reachable through the theme toggle in the navbar; the paper theme is the default.

---

## Live links

| | |
|---|---|
| **Live site** | https://theprabhanshu-dev.github.io/prabhanshu-portfolio/ |
| **Repository** | https://github.com/thePrabhanshu-dev/prabhanshu-portfolio |
| **GitHub profile** | https://github.com/thePrabhanshu-dev/ |
| **Email** | [prabhupandit82@gmail.com](mailto:prabhupandit82@gmail.com) |

---

## Sections

| # | Section | Notes |
|---|---------|-------|
| 1 | Hero | Giant display headline with script accent, typing rotator, availability indicator, tilted photo-frame collage, resume / work / GitHub / LinkedIn CTAs |
| 2 | About | Giant "A little *about me*" heading, corner-bracket illustration panel, pillar cards, animated stat counters |
| 3 | Skills | Six skill groups with real brand icons on paper cards |
| 4 | Experience | Animated career timeline (VVDN Technologies, Techpile Technology, Aviner Innovative Solution) |
| 5 | Projects | Browser-window mockup carousel with traffic lights, URL bar, preview/details tabs and a five-tile dock |
| 6 | Services | Ten service cards |
| 7 | Education | B.Tech / B.E. Computer Science — LDC Group of Institute |
| 8 | GitHub | Live data from the public GitHub REST API (profile, repos, stats) with an honest fallback state |
| 9 | Contact | Validated contact form, email / GitHub / LinkedIn / WhatsApp actions |
| 10 | Footer | Social links, navigation, copyright, back-to-top |

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.4.6 (App Router, `output: "export"`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`) + custom paper/editorial design system in `src/app/globals.css` |
| Animation | Framer Motion 14 |
| Icons | Lucide React (UI) + Simple Icons (brand/tech) |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting | GitHub Pages (static export, free) |

No secrets, API keys, or access tokens are committed. The GitHub widget only uses the unauthenticated public REST API.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

### All scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Lint-free production build → static export in `out/` |
| `npm run lint` | ESLint check |
| `npm run preview` | Serve the built `out/` folder locally on port `4173` (under `/prabhanshu-portfolio`) |
| `npm run generate:resume` | Regenerate `public/resume.pdf` from `src/lib/site-data.ts` |
| `npm run generate:og` | Regenerate `public/og-image.svg` / `public/og-image.png` |
| `npm run generate:icons` | Regenerate `public/favicon.svg` / `public/apple-icon.png` |

> `npm run preview` reproduces the GitHub Pages URL structure locally, so `basePath` issues show up before deploying.

---

## Editing content

**Almost all content lives in one file:** [`src/lib/site-data.ts`](src/lib/site-data.ts).

Change it and the whole site updates — hero copy, about text, skills, timeline entries, projects, services, education, contact details, social links and SEO keywords.

Things worth knowing:

- **Dates, achievements and responsibilities are deliberately not invented.** Timeline entries without dates are marked as editable — fill in the real dates.
- **Missing links use editable placeholders.** Project "View Details" / repository buttons point to `#` until a real URL is supplied.
- **No testimonials or client names** are included, because none were supplied.
- **LinkedIn and WhatsApp** use placeholders until the real profile links are provided — update `siteConfig.linkedin` / `siteConfig.whatsapp` in `site-data.ts`.

### Project structure

```
prabhanshu-portfolio/
├─ public/                 # favicon, OG image, resume PDF
├─ scripts/                # asset generators + local preview server
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx        # metadata, fonts, JSON-LD, theme init
│  │  ├─ page.tsx          # section composition
│  │  ├─ globals.css       # paper/editorial design system (paper, ink, lilac, lime, display + script type)
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components/
│  │  ├─ layout/           # navbar, footer, preloader, cursor, background FX
│  │  ├─ sections/         # one component per page section
│  │  └─ ui/               # glass card, section heading, buttons, chips…
│  └─ lib/
│     ├─ site-data.ts      # ← all content lives here
│     └─ site-url.ts       # basePath-aware URL helpers
```

### Adding a project

Append an object to the `projects` array in `src/lib/site-data.ts`. The card component picks it up automatically.

### Changing the deployed URL

`basePath` lives in [`next.config.ts`](next.config.ts) and must match the repository name:

```ts
basePath: "/prabhanshu-portfolio",
```

If the repo is renamed, update `basePath`, `SITE_BASE_PATH` in `src/lib/site-url.ts`, and `SITE_URL`.

---

## Contact form behaviour

The form performs **client-side validation** (name, valid email, subject, message ≥ 20 characters) and then hands the message to the user's mail client via `mailto:`. It never claims a message was sent, because there is no backend in this static build.

To collect submissions properly, connect a form service (Formspree, Web3Forms, Basin, or a serverless function) and update `src/components/sections/contact.tsx`.

---

## GitHub Pages deployment

Deployment is automated by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push to `master` (or `main`).
2. GitHub Actions builds the static export and uploads `out/` as the Pages artifact.
3. GitHub Pages serves it at `https://theprabhanshu-dev.github.io/prabhanshu-portfolio/`.

**One-time repository setup:** Settings → Pages → Source → *GitHub Actions*.

Manual fallback (if you prefer not to use Actions):

```bash
npm run build
# then publish the contents of out/ to the gh-pages branch
```

---

## SEO & performance

- Per-page metadata, Open Graph and Twitter cards, canonical URL, sitemap and robots.
- JSON-LD `Person` schema describing the professional profile.
- Semantic landmarks, skip-to-content link, visible focus rings, ARIA labels, `prefers-reduced-motion` support.
- Static export — no server runtime, no hydration cost beyond one pass, images unoptimized-but-CDN-free.
- Zero console errors or warnings; verified at 390 / 768 / 1024 / 1280 / 1440 px with no horizontal overflow.

---

## Responsiveness notes

- The full floating pill navigation (nine links plus social/CTA actions) appears at **1280 px and above**. Below that the navbar collapses into a hamburger drawer so the pill never overflows.
- Hero collage stacks into a single tilted frame on phones and tablets.
- The GitHub section degrades gracefully when the public API is rate-limited or unreachable.

---

## Placeholders awaiting real content

- The hero collage uses a generated **monogram "PS" frame** — drop in a real portrait by replacing the frame in `src/components/sections/hero.tsx`.
- Timeline `period` values are empty on purpose: add the real dates in `src/lib/site-data.ts`.
- `siteConfig.linkedin` / `siteConfig.whatsapp` are placeholders until the real profile links are supplied.

---

## Accessibility

- Landmarks and a logical heading order.
- Keyboard-operable navigation, drawer, theme toggle, form and back-to-top.
- `aria-expanded`, `aria-modal`, `aria-label` on custom controls.
- Colour contrast meets WCAG AA for body text and interactive elements in both themes.
- Animations respect `prefers-reduced-motion`.

---

## License

© Prabhanshu Shukla. All rights reserved.
