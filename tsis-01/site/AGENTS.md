# AGENTS.md — instructions for AI assistants working on this site

## Scope

Personal website of Yernur Amankos (KBTU, Information Systems, 2nd year), in Kazakh (`kk`),
Russian (`ru`) and English (`en`). One page per language (`/kk/`, `/ru/`, `/en/`) plus a 404 page.
Sections: hero, about, education, experience, tools, contact; the footer holds the copyright and
GitHub / Telegram / Instagram icons. The visual design follows the owner's Figma frame
"Slide 16:9 - 1" (1920 px, 1526 px content column, dark hero, translucent 70 px bar, Montserrat hero,
Helvetica Neue text, "+" grid behind the contact section).
Next.js 16 App Router, React 18, TypeScript, exported as static files and hosted on InfinityFree over HTTPS.

Out of scope: login/authentication, databases, API routes, server actions, middleware, analytics,
cookies. None of these work with `output: "export"` on InfinityFree.

## Commands

```bash
cd site
npm install
npm run dev          # http://localhost:3000/en/
npm run build        # static export to out/ (also runs the TypeScript check)
npm start            # serve out/
npm run typecheck

# TSIS checker, from tsis-01/. Delete local build folders first: the checker fails W2
# if site/node_modules exists on disk, even though git ignores it.
rm -rf site/node_modules site/.next site/out && python3 tests/check_tsis.py
```

Deploy: upload the contents of `out/` to InfinityFree `htdocs/` (see README.md).

## Conventions

- **Content is separate from presentation.** Every visible text lives in `src/dictionaries/{kk,ru,en}.ts`.
  `en.ts` defines the `Dictionary` type; a key added to one file must be added to all three, or the
  build fails. Never hard-code visible text in a component.
- Server components by default. Use `"use client"` only for state or browser APIs: Header (menu),
  LanguageSwitch, Avatar (image fallback). Product names; links in `src/data/links.ts` in `src/data/tools.ts` are not
  translated; everything else is.
- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`; one `h1`; every `img` has `alt`;
  icon-only links have an `aria-label`.
- CSS: one stylesheet, `src/app/globals.css`, mobile-first, colours and spacing only through the
  `:root` variables. No CSS framework.
- TypeScript strict, no `any`. Imports use the `@/` alias for `src/`.
- Static-export rules: no `next/image` optimisation, no server-only features, and links end with `/`
  (`trailingSlash: true`).
- Privacy: **never** add a phone number, student ID, home address, grades or documents. Contact only
  via e-mail, GitHub, Telegram and Instagram. Every fact about the owner must be true; no invented awards or projects.
- Do not commit `node_modules/`, `.next/`, `out/`, `.env` or any credentials. Keep `site/` under 25 MB.

## Acceptance criteria (definition of done)

- AC: the language switch (globe + KK / RU / EN, opening a list of the three languages) is on every
  page; it opens with a click and closes with Escape or a click outside. Choosing a language opens the
  same section of the page in it, with the correct `<html lang>`, `<title>` and meta description.
- AC: `/` redirects to the last chosen language, else the browser language, else Kazakh.
- AC: at 360 px width there is no horizontal scrolling, and the menu opens with the burger button.
- AC: the "Email me" button opens the visitor's mail app addressed to the owner; nothing is stored.
- AC: the footer shows GitHub, Telegram and Instagram icons; each opens the profile in a new tab.
- AC: if `public/img/avatar.png` is missing, the initials "YA" are shown instead of a broken image.
- AC: an unknown URL shows the trilingual `notfound.html` with a link home.
- AC: Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly (UTF-8).
- AC: `npm run build` succeeds, and `python3 tests/check_tsis.py` passes W1–W6.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
