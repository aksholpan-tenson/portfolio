# Aksholpan Amanzholkyzy — Portfolio

Personal portfolio website of Aksholpan Amanzholkyzy, a cybersecurity student at
Astana IT University and aspiring AI Product Engineer. A single-page site with a
dark, pixel-art visual style.

**Live site:** https://akoshportfolio.vercel.app/

## Technologies

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- Google Fonts via `next/font`: Press Start 2P and Pixelify Sans

## Features

- Two languages: English (`/en`) and Russian (`/ru`) with an EN | RU switch in
  the header. Opening `/` picks the language from the saved choice or the browser
  language (`src/proxy.ts`)
- Sections: Hero, About Me, Technical Skills, Projects, Learning Goals, Contact
- Responsive layout for desktop and mobile
- Dark blue theme with a touch of Frutiger Aero: glossy aqua buttons with a shine
  effect, glassy pixel cards and slowly rising bubbles in the background
- Animated scene inspired by my [Desktop Pet](https://github.com/aksholpan-tenson/desktop-pet)
  app: a pixel cat carries files across the "desktop" into the matching folder
- Visible keyboard focus states; all animations respect `prefers-reduced-motion`
- Statically prerendered page
- All text content kept in one data file, separate from the layout

## Project structure

```
src/
  app/
    [lang]/
      layout.tsx    # root layout per language, fonts, page metadata
      page.tsx      # page sections and components
    globals.css     # theme colors, pixel styles and animations
  data/
    portfolio.ts    # all site content in English and Russian
  i18n.ts           # supported languages
  proxy.ts          # redirects / to /en or /ru
  components/
    PixelSprite.tsx     # draws pixel-art sprites from text rows
    BubbleField.tsx     # background bubbles
    DesktopPetScene.tsx # animated desktop pet cat
    LanguageSwitch.tsx  # EN | RU switch
```

To update the content, edit `src/data/portfolio.ts` (both the `en` and `ru` objects;
TypeScript reports an error if the Russian version misses a field).

## Getting started

Requirements: Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/aksholpan-tenson/portfolio.git
cd portfolio
npm install
```

## Local development

```bash
npm run dev
```

Open http://localhost:3000. Changes are reloaded automatically.

```bash
npm run lint
```

Runs ESLint.

## Production build

```bash
npm run build
npm start
```

`npm run build` creates an optimized build and type-checks the project;
`npm start` serves it on http://localhost:3000.

## Security

The site is a static page with no forms, logins, cookies or user data. On top of
that, it sends these security headers on every response (configured in
`next.config.ts`):

| Header | Purpose |
| --- | --- |
| `Content-Security-Policy` | Scripts, styles, fonts and images load only from the site itself; plugins (`object-src 'none'`), `<base>` tag changes and form submissions to other sites are blocked; the page cannot be embedded in frames (`frame-ancestors 'none'`) |
| `X-Frame-Options: DENY` | Clickjacking protection for older browsers |
| `X-Content-Type-Options: nosniff` | Browsers do not guess file content types |
| `Referrer-Policy: strict-origin-when-cross-origin` | Other sites receive only the domain, not the full page URL |
| `Permissions-Policy` | Camera, microphone, geolocation, payment, USB and interest-based ad tracking are disabled |
| `Cross-Origin-Opener-Policy: same-origin` | Isolates the page from windows it opens |
| `Strict-Transport-Security` | Forces HTTPS for two years |

The `X-Powered-By` header is turned off. The Content Security Policy allows
`'unsafe-inline'` for scripts and styles, because Next.js adds small inline scripts
to statically prerendered pages; a stricter nonce-based policy would require
rendering the page on every request. `'unsafe-eval'` is allowed only in development.

Other measures:

- Fonts are self-hosted through `next/font`, so the page makes no requests to
  third-party servers.
- All external links open with `rel="noopener noreferrer"`.
- No `.env` files or secrets are stored in the repository; `.env*` is ignored by Git.
- Dependencies are checked with `npm audit` (0 known vulnerabilities at the time
  of writing).

## Deployment

The site is deployed on Vercel: https://akoshportfolio.vercel.app/. Every push to
the `main` branch on GitHub triggers a new production deployment.

## Development process

This portfolio was built with the help of an AI coding assistant (Claude Code).
I defined the content and requirements, and reviewed and tested the result.
