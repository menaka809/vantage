# Vantage: a concept website for a creative studio

[![CI](https://github.com/menaka809/vantage/actions/workflows/ci.yml/badge.svg)](https://github.com/menaka809/vantage/actions/workflows/ci.yml)

A concept website for Vantage, a fictional studio for motion design, interactive web and brand identity. It's a portfolio piece, not a real company: the studio, its team and its clients are made up. The site itself is fully built, with kinetic type, page transitions, four case studies whose artwork is drawn entirely in code, and a brief form that really works. Built with Next.js 16 and React 19.

**[Open the live demo →](https://vantage-virid-six.vercel.app/)** The brief form is real: sending it emails the inbox behind the demo through Resend.

![Vantage hero: the VANTAGE wordmark on the fold under a reel of the four case studies](docs/screenshots/hero.webp)

## Highlights

### Motion
- **Editorial hero.** The wordmark sits on the fold, sized so its edges line up exactly with the content column at every screen width. Its letters rise from behind the baseline in pure CSS, so the hero paints from the server HTML before any JavaScript loads. Above it, a single "Start a project" button and a reel that cycles the four case studies (paused on hover or focus, with progress bars to pick one). With a mouse, letters near the cursor push away and swell.
- **Page transitions.** A coral panel rises over the page on click and rolls away to reveal the next one, including from the work gallery and every "Next case study" card. Middle-click and Ctrl/Cmd-click still open a new tab, because they're real links.
- **Custom cursor** with context labels ("View case", "Profile", "Next"), a cursor-following project preview in the gallery, magnetic buttons, and a scroll-velocity marquee.
- **Lenis smooth scrolling**, with section links that work from any page (`/#work`) and move keyboard focus to the section.

### Case studies with code-drawn artwork
- **Four pages from one template** (`/work/[slug]`, statically generated): a large title with a one-line summary, a four-cell spec strip, a full-bleed visual, the challenge and the idea in a sentence each, three figures around a one-line quote, results that count up on scroll, and the next case study as a wide artwork card.
- **No stock photos and no client logos.** Every visual is SVG and CSS built around a single motif per project: Halo's rings expand like a payment arriving, Drift's sound waves braid around an earpiece, Nova's light burst turns slowly, and Orbit's modules glide along their tracks to positions set by each city's coordinates.
- **Each project has its own share image** generated at build time, so links preview with the project's artwork.

### A brief form that actually works
- **`POST /api/contact`** validates with Zod, drops bot submissions caught by a honeypot field, rate-limits by IP and emails the brief through Resend with a reply-to set to the sender.
- **Every state designed:** inline validation (each question ticks off as it's answered), sending, success (focus moves to the confirmation), offline, rate-limited and server errors. Errors are announced to screen readers, and the form links to a plain-language [privacy page](https://vantage-virid-six.vercel.app/privacy).

### Quality
- **Accessibility:** WCAG AA contrast for every text colour, measured with the film-grain overlay on top. Also a skip link, visible focus rings, labelled form fields, a mobile menu and profile dialog that trap focus and close on Escape, and 44px tap targets.
- **Reduced motion:** with the OS setting on, framer-motion skips transforms, Lenis and the custom cursor turn off, the marquee stands still, and every case-study animation shows a designed still frame. Nothing is hidden waiting for an animation.
- **Performance:** self-hosted fonts with size-matched fallbacks, so text doesn't shift when they load. GSAP loads only when the marquee nears the screen, framer-motion's animation features load once the browser is idle (or on the first tap), and the hero reel draws only its first slide up front. Lighthouse mobile on a production build: 91–94 performance and 100 for accessibility, best practices and SEO on the home, contact and case-study pages, with zero layout shift.
- **SEO and sharing:** a title template, Open Graph and Twitter cards, generated share images, an icon, a sitemap that includes every case study, robots, and a branded 404.

## Screenshots

| Work gallery | Case study |
|---|---|
| ![Work gallery with the Halo preview following the cursor](docs/screenshots/work-gallery.webp) | ![The Halo case study's code-drawn hero](docs/screenshots/case-study.webp) |
| **Brief form** | **Brief sent** |
| ![Contact page with the four-question brief form](docs/screenshots/contact.webp) | ![Form success state](docs/screenshots/form-success.webp) |

<p>
  <img src="docs/screenshots/mobile.webp" alt="Hero on a phone" width="260" />
  <img src="docs/screenshots/mobile-case-study.webp" alt="The Orbit case study on a phone" width="260" />
</p>

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | GSAP, Lenis, Framer Motion, CSS keyframes |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Tooling | ESLint, GitHub Actions CI (typecheck, lint, build), Vercel |

## Project structure

```
app/
  work/[slug]/         Case-study template and per-project share image
  api/contact/         Brief endpoint (validation, honeypot, rate limit, Resend)
  contact/  privacy/   Brief form page and privacy page
  opengraph-image.tsx  Generated share card
components/
  visuals/             Code-drawn artwork for each project (Halo, Drift, Nova, Orbit)
  case/                Count-up results and the next-case-study card
  KineticHero.tsx      Editorial hero: masked wordmark and case-study reel
  PageTransition.tsx   Route wipes; TransitionLink plays the exit wipe
  WorkGallery.tsx      Case-study list with the cursor-following preview
  useDialog.ts         Focus trap, Escape and scroll lock for the menu and dialogs
lib/
  projects.ts          All case-study content
  site.ts              Site name, URLs and brand colours
scripts/
  fetch-fonts.mjs      Downloads the Fontshare fonts before each build
```

## Run locally

Requires Node.js 22+.

```bash
npm ci
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

The fonts (Clash Display and General Sans) are downloaded from Fontshare before `dev` and `build`, because their licence allows self-hosting but not redistributing the files in a repository.

| Variable | What it's for |
|---|---|
| `RESEND_API_KEY` | Resend API key. Without it, the form still succeeds locally but nothing is emailed. |
| `CONTACT_TO` | Inbox that receives each brief. |
| `CONTACT_FROM` | Sender address. `onboarding@resend.dev` works as long as `CONTACT_TO` is the email your Resend account is registered with; to send anywhere else, verify a domain in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Optional canonical URL for share images and the sitemap. Defaults to the Vercel production URL. |

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run fonts` | Download the fonts (runs automatically before `dev` and `build`) |

## About

Designed and built by **Malith**, a freelance Next.js / React developer. Vantage and its clients are fictional; the brief form is real.
