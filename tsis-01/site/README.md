# Yernur Amankos — personal website

A one-page personal website in **Kazakh, Russian and English**: a hero, about, education (KBTU,
Information Systems; Apec Petrotechnic Higher College, Atyrau), work experience (Norsec Delta Projects),
tools, an "Email me" contact button and a footer with GitHub, Telegram and Instagram links. Built for TSIS #01 (AI-Driven Software
Engineering, KBTU, Fall 2026).

The visual design follows the owner's Figma frame "Desktop - 1" (dark hero with a desk photograph,
translucent top bar, Montserrat headline, globe language button, outlined "Contact me" button). The
sections below the hero are not in the frame and continue its style.

## Stack

- **Next.js 16** (App Router) with **static export** (`output: "export"`): the build is plain HTML,
  CSS and JS, because InfinityFree cannot run a Node.js server.
- **React 18.3.1** and **TypeScript 5** (strict).
- Plain CSS (`src/app/globals.css`), no CSS framework, no CDNs. Montserrat is downloaded by
  `next/font` at build time and served from the site itself (the build needs internet once).

**Note on React 18.** `package.json` pins React 18.3.1, which Next 16 still accepts, but the build
prints: *"React 18 support is deprecated in Next.js 16 and will be removed in Next.js 17."* The App
Router also renders with the React build bundled inside Next.js, not with the React 18 in
`node_modules`. Moving to React 19 means changing three versions in `package.json`
(`react`, `react-dom`, `@types/react*`); no code change is expected.

## Structure

```
src/app/[lang]/layout.tsx   root layout: <html lang>, metadata per language, static params kk/ru/en
src/app/[lang]/page.tsx     the page: all sections, texts from the dictionary
src/app/globals.css         all styles, mobile-first, variables at the top
src/components/             Header, LanguageSwitch (globe dropdown), GlobeIcon, Avatar, ContactForm, Section
src/data/tools.ts           the Tools list (product names and icon paths, not translated)
src/dictionaries/en.ts      English texts; its shape is the `Dictionary` type
src/dictionaries/kk.ts      Kazakh texts   (must match en.ts: checked by TypeScript)
src/dictionaries/ru.ts      Russian texts
src/i18n/config.ts          the list of languages, their codes and names
public/index.html           "/" → /kk/, /ru/ or /en/ (last choice, else browser language, else kk)
public/notfound.html        trilingual 404 page
public/.htaccess            HTTPS redirect, ErrorDocument 404, UTF-8, no directory listing
public/img/hero-desk.png    hero background (from the Figma design)
public/img/globe-*.svg      globe icon layers (from the Figma design)
public/img/tools/*.svg      tool logos (Simple Icons, brand colours)
public/img/photo.jpg        owner's photo (initials "YA" shown if missing)
```

Each language is its own static page, `/kk/`, `/ru/` and `/en/`, so `<html lang>`, the title and the
description are correct in the HTML itself. The language switch opens the same page in the other
language with the same `#section` and scroll position.

## How to run locally

Requires Node.js 20.9 or later.

```bash
cd site
npm install
npm run dev          # development: http://localhost:3000/kk/
npm run build        # production: writes the static site to out/
npm start            # serves out/ at http://localhost:3000 (via npx serve)
npm run typecheck    # TypeScript only
```

`/` and the 404 page come from `public/` and work only in the built site (`npm run build` and then
`npm start`), not in `npm run dev`.

## How to deploy (InfinityFree)

1. `npm run build`.
2. InfinityFree client area → your account → **File Manager** (or FTP).
3. Upload **the contents of `out/`** into `htdocs/`, including `.htaccess` and the `_next/` folder.
4. Control panel → issue the free **SSL certificate** and wait until it is active.
5. Open `https://<subdomain>/`, check all three languages, the mobile layout and the contact form.

Only the source is committed: `node_modules/`, `.next/` and `out/` are in `.gitignore`. Never upload
or commit passwords, `.env` files or FTP credentials.

## Licences of reused parts

| Component | Licence |
| --- | --- |
| Next.js | MIT |
| React, React DOM | MIT |
| TypeScript | Apache-2.0 |
| Montserrat font (via `next/font/google`) | SIL Open Font License 1.1 |
| Tool logos: React, Supabase, Node.js, Neon, Tailwind CSS, PostgreSQL — from [Simple Icons](https://simpleicons.org) 16.40 | Icon files CC0-1.0; the logos are trademarks of their owners, used only to name the tools |
| Hero desk photograph `hero-desk.png` (from the Figma design) | **Source and licence to be confirmed by the owner** (stock photo?) |
| Globe icon layers `globe-*.svg` (from the Figma design) | Owner's Figma file |

No template or CSS framework is used. All other code, styles and the favicon were written for this project.
