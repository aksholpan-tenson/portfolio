# Aksholpan Amanzholkyzy — Portfolio

Personal portfolio website of Aksholpan Amanzholkyzy, a cybersecurity student at
Astana IT University and aspiring AI Product Engineer. A single-page site with a
dark, pixel-art visual style.

## Technologies

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- Google Fonts via `next/font`: Press Start 2P and Pixelify Sans

## Features

- Sections: Hero, About Me, Technical Skills, Projects, Learning Goals, Contact
- Responsive layout for desktop and mobile
- Dark theme with purple accents, pixel-style cards and buttons
- Visible keyboard focus states; the blinking cursor respects `prefers-reduced-motion`
- Statically prerendered page
- All text content kept in one data file, separate from the layout

## Project structure

```
src/
  app/
    layout.tsx      # root layout, fonts, page metadata
    page.tsx        # page sections and components
    globals.css     # theme colors and pixel styles
  data/
    portfolio.ts    # all site content (profile, skills, projects, goals, contacts)
```

To update the content, edit `src/data/portfolio.ts`.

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

## Deployment

The site is not deployed yet. As a standard Next.js app it can be deployed to
any platform that supports Next.js, for example Vercel: import the GitHub
repository and keep the default build settings.

## Development process

This portfolio was built with the help of an AI coding assistant (Claude Code).
I defined the content and requirements, and reviewed and tested the result.
