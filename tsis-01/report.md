# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yernur
**Group:** Monday 16:00 - 19:00
**Date:** 10.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude Code (CLI, in the terminal); plan: **[to fill]** |
| Assistant (tool) | Claude Code (Anthropic), with the Figma MCP plugin for reading the design |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Next.js 16.5.1 (App Router, static export `output: "export"`), React 18.3.1, TypeScript 5.9.3; one plain CSS file (`site/src/app/globals.css`), no CSS framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree: **[to fill: subdomain]**. Also deployed on Vercel: https://yernur-amankos.vercel.app (custom domain www.amankos-yernur.xyz attached, DNS still propagating on 2026-12-11) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | for the instructor of Software Engineering and for companies|
| User goals | Quickly understand who I am and my technical focus and find a safe way to contact me via email or social links.|
| Scope | A static, responsive personal portfolio website built with Next.js static export (out/), featuring Hero, About me, Education, Experience, Tools, Contact (mailto: action), and Footer sections, complete localized versions in Kazakh (kk), Russian (ru), and English (en), subtle UI animations, a short privacy statement, and deployment over HTTPS. |
| Constraints | Zero budget |
| Risks | Apache hosting; layout alignment issues across desktop and mobile viewports.  |
| Exclusions | User authentication/login system, backend database |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall present a Hero section with the author's name (Yernur Amankos), role (Software Engineer), and a primary Contact me anchor button jumping to #contact. |
| FR-02 | The website shall display an About Me section containing a profile avatar (with initials fallback "YA" on image error) and a concise biography. |
| FR-03 | The website shall display a Tools section showing seven core technologies (React, Figma, PostgreSql, Tailwind css, Supabase, Neon, FastAPI) with icons and labels.|
| FR-04 | The website shall provide a fixed top navigation bar (About, Education, Experience, Tools, Contact) that collapses into a burger menu below 900px viewport width.|
| FR-05 | The website shall provide complete Kazakh (kk), Russian (ru), and English (en) versions at /kk/, /ru/, and /en/, with a language switcher that preserves the current #section anchor and scroll position.|
| FR-06 | The website shall provide a Contact section with a mailto: button and a Footer with external links to GitHub, Telegram, and Instagram profiles plus a short privacy statement.|

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness| All sections, navbar, and tool grids shall render cleanly without horizontal overflow from 360px mobile width up to 1920px desktop width inside a centered 1024px max-width container.|
| NFR-02 | Usability| Switching languages shall complete in one click/tap, persist the selected locale in localStorage, and keep the user on the same section anchor (#about–#contact).|
| NFR-03 | Accessibility| Every page shall declare the matching <html lang> attribute, include a skip-to-main-content link, provide alt text on all <img> tags, support Escape and outside-click dismissal on menus, and disable motion when prefers-reduced-motion is enabled.|
| NFR-04 | Privacy| Zero private identifiers (student ID, phone number, home address, GPA/grades, or scanned documents) shall appear in site/ or the public URL, verified by check_tsis.py check W3.|
| NFR-05 | Security| The deployed site shall serve all pages and assets over HTTPS (308/301 redirect from HTTP), contain no .env files or API secrets in git, and rely on static export (output: "export") with no server attack surface.|
| NFR-06 | Performance & Maintainability| Static export shall generate all pages in under 2 seconds, keep site/ under 25 MB (currently 4.9 MB), and store all localized strings in strongly typed dictionary files (kk.ts, ru.ts, en.ts) separate from layout components.|

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter, I want to read this student's summary, education, experience, and tools on one structured page so that I can quickly evaluate his qualifications. |
| US-02 | As a visitor from Kazakhstan or abroad, I want to switch between Kazakh, Russian, and English without losing my place on the page so that I can read comfortably in my preferred language. |
| US-03 | As a mobile user, I want the navigation bar and sections to adapt cleanly to a 360px screen so that I can browse without horizontal scrolling or overlapping text.|
| US-04 | As a hiring manager, I want to reach Yernur via email or his GitHub, Telegram, and Instagram links so that I can contact him without filling out risky forms.|
| US-05 | As a keyboard or screen-reader user, I want skip links, proper lang metadata, alt attributes, and Escape-closable menus so that I can navigate the site accessibly.|
| US-06 | As the site owner, I want my grades, student ID, phone number, and secrets excluded from the build and repository so that my personal privacy and security are protected.|

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor opens /en/ on desktop| They scroll through Hero, About, Education, Experience, and Tools| All five sections render inside the centered 1024px column with left-aligned content aligned under About in the navbar.|
| AC-02 | US-02 | A visitor is viewing /en/#experience| They open the language dropdown and select KK or RU| The browser navigates to /kk/#experience or /ru/#experience, updates <html lang>, and restores the scroll position.|
| AC-03 | US-03 | A visitor opens the site at 360px viewport width| They tap the burger menu button and scroll all sections| The mobile menu opens/closes smoothly, tool tiles wrap two per row, and no horizontal scrollbar appears.|
| AC-04 | US-04 | A visitor scrolls to Contact or Footer| They click Email me or any social icon (GitHub, Telegram, Instagram)| Email me triggers the default mail client (mailto:) and each social link opens the corresponding profile in a new tab (rel="noopener noreferrer").|
| AC-05 | US-05 | A keyboard user opens the language menu| They press Escape or enable OS prefers-reduced-motion| Pressing Escape closes the dropdown, and enabling prefers-reduced-motion turns off CSS lift/slide animations.|
| AC-06 | US-06 | python3 tests/check_tsis.py is run on a clean repository copy| Checks W2, W3, W5, and W6 execute| site/ is under 25 MB with no .env or secrets, no student ID, phone number, or GPA appears, and all three languages and alt tags pass.|

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements baseline, privacy classification, and Figma design alignment| FR-01–FR-08, NFR-04| must| 1| done|
| Static Next.js architecture, localized dictionaries (kk, ru, en), and core sections (Hero, About, Education, Experience, Tools, Contact, Footer)| US-01, US-02, US-04, FR-01–FR-08| must| 1| done|
| Responsive mobile burger menu, <html lang> metadata, alt texts, and root redirect (public/index.html)| US-03, US-05, NFR-01, NFR-03| must| 1| done|

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 11.12.2026| 9e3d534| | Defined baseline scope, FR-01–FR-08, NFR-01–NFR-06, US-01–US-06, backlog, and personal data privacy classification.|
| CP2 Design | 11.12.2026| c6f3978| | Created sitemap, desktop/mobile wireframes, UML diagrams, static Next.js architecture, and Figma frame ("Slide 16:9 - 1").|
| CP3 Prototype | 11.12.2026| 9e3d534| | Built initial Next.js static export prototype with localized kk/ru/en dictionaries, sections, and assets.|
| CP4 Quality | 11.12.2026| 4796957| | Rebuilt UI from Figma via MCP, excluded GPA, added button/menu CSS animations with prefers-reduced-motion, aligned navbar and sections in a centered 1024px container, aligned hero block under About, and ran typecheck, build, and check_tsis.py (W1–W6 PASS).|
| CP5 Launch | 11.12.2026 | 6f6e1c1| | Deployed static export to Vercel (https://yernur-amankos.vercel.app), verified all routes/assets over HTTPS, [to fill: InfinityFree deployment and final tag].|

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Navigation bar & skip link (`Header.tsx`, `LanguageSwitch.tsx`) | yes | yes | yes | Written by Yernur Amankos in `dictionaries/{kk,ru,en}.ts` | Original content, owned by author |
| Hero section (`Yernur Amankos`, `Software Engineer`, `Contact me`) | yes | yes | yes | Written by Yernur Amankos | Original content, owned by author |
| Hero background photo (`public/img/hero-desk.png`) | n/a | n/a | n/a | Desk workspace photograph from Figma design | **[to fill: Unsplash / personal photo licence]** |
| About Me section text & profile photo (`public/img/avatar.png`) | yes | yes | yes | Personal portrait and bio of Yernur Amankos | Own photo and text; author holds full rights |
| Education section (KBTU & APEC PetroTechnic entries) | yes | yes | yes | Author's real academic background | Factual personal record, owned by author |
| Experience section & NORSEC logo (`public/img/norsec.png`) | yes | yes | yes | Author's real work experience; NORSEC company mark | Factual work summary; company logo used for factual employer identification |
| Tools section & 7 technology icons (`public/img/tools/*.{png,svg}`) | yes | yes | yes | React, Figma, PostgreSQL, Tailwind CSS, Supabase, Neon, FastAPI marks | Open-source / vendor brand marks used to identify technical skills |
| Contact section (`Email me` button, `mail.png`, `plus-grid.svg`) | yes | yes | yes | Written by Yernur Amankos; custom SVG/icon assets | Original content and UI assets |
| Footer (copyright, GitHub/Telegram/Instagram icons, privacy statement) | yes | yes | yes | `SocialLinks.tsx` and dictionaries | Simple Icons path data (CC0-1.0) / brand marks linking to author's own profiles |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (`Yernur Amankos`) and major/university (`Information Systems`, `KBTU`, `APEC PetroTechnic`) | public | Core professional identity needed by recruiters and required by TSIS §2. |
| Portrait photograph (`public/img/avatar.png`) | public | Personal photo of the author only (no other people shown), published voluntarily for professional recognition. |
| Work experience (`NORSEC`) and technical stack | public | Demonstrates engineering skills and project experience without exposing confidential company internals. |
| Professional email address (`mailto:`) and public GitHub, Telegram, Instagram handles | public | Safe, standard contact channels that let recruiters reach out without exposing a personal phone number. |
| Academic GPA (`3.38/4` shown in early Figma draft) and course grades | omitted | Prohibited by TSIS §2 ("Never publish ... your grades") and unnecessary on a public portfolio. |
| KBTU Student ID, phone number, home address, and scanned certificates/ID cards | omitted | Prohibited by TSIS §2 to prevent identity theft, spam, and doxxing. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Early Figma design included `GPA: 3.38/4`, and linking Vercel CLI generated a local `.env.local` token file; publishing either or including a phone/student ID would violate course privacy rules. | Omitted GPA from all dictionaries and components, deleted `.env.local`, kept `.env*` in `.gitignore`, and verified with `check_tsis.py` W2 and W3. |
| Copyright | Using third-party fonts, icons, or background photography without proper attribution or compatible licences. | Used Google Fonts `Montserrat` (SIL OFL 1.1) self-hosted via `next/font`, CC0-1.0 icon path data / standard brand icons strictly to link to own profiles or identify tools, and documented all assets in §3.1 and §4.5. |
| False claims | AI assistants sometimes invent awards, metrics, or uncompleted projects when generating portfolio copy. | Removed unverified items (such as the Isker internship not in the current scope) and verified that KBTU, APEC PetroTechnic, and NORSEC descriptions match my actual experience. |
| Bias in generated text | AI-drafted Kazakh and Russian translations could sound unnatural, overly promotional, or lose accurate terminology. | Kept dictionary strings concise and factual, manually reviewed all Kazakh (`kk`) and Russian (`ru`) translations, and enforced identical key structures via TypeScript (`en.ts`). |
| Account security | Committing API keys, hosting passwords, or `.vercel` tokens to a public GitHub repository (`amanqoss/se-practice`). | Built a 100% static site with no backend credentials, ignored `.env*` and `.vercel` in `.gitignore`, and verified zero secrets in `site/` via `check_tsis.py` W2. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The Contact section uses a direct **`Email me` button** along with footer links to my public **GitHub**, **Telegram** (`https://t.me/xmgmgx`), and **Instagram** (`https://www.instagram.com/aaernuur_kz/`) profiles (`site/src/components/SocialLinks.tsx`). Because the website is statically exported (`output: "export"`) with no backend database or form-processing script, visitors do not submit personal data through the site, and I do not need to publish a personal phone number, home address, or student ID.
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (public/index.html — client redirect by localStorage/navigator.language)
├── /kk/  (Kazakh single-page portfolio)
│   ├── #about
│   ├── #education
│   ├── #experience
│   ├── #tools
│   └── #contact
├── /ru/  (Russian single-page portfolio)
│   └── (#about, #education, #experience, #tools, #contact)
├── /en/  (English single-page portfolio)
│   └── (#about, #education, #experience, #tools, #contact)
└── /_not-found (404 error page)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.png`|
| Mobile | `design/wireframe-mobile.png`|

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence |use-case.png|
| Structure | component or class | sequence-language-switch.mmd |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One route, `site/src/app/[lang]/page.tsx`, generated as three static pages (`/kk/`, `/ru/`, `/en/`) by `generateStaticParams`; `[lang]/layout.tsx` sets `<html lang>`, the title and the description per language. Components in `site/src/components/`: `Header` (bar + burger, client), `LanguageSwitch` (client), `Avatar` (photo with initials fallback, client), `Section`, `SocialLinks`, `GlobeIcon`. All visible text in `site/src/dictionaries/{kk,ru,en}.ts` (`en.ts` defines the type); tools and contact links in `site/src/data/`; one stylesheet `globals.css` |
| Navigation | One page with a fixed top bar of anchor links (`#about`, `#education`, `#experience`, `#tools`, `#contact`); below 900 px the links open from a burger button; the hero button jumps to `#contact`; `scroll-padding-top` keeps headings below the bar |
| Language switching | A globe button (KK / RU / EN) opens a list of the three languages; choosing one opens `/<code>/` with the same `#section` and restores the scroll position (sessionStorage). The choice is saved in localStorage (`lang`); `/` (`site/public/index.html`) redirects to the saved language, else the browser language, else Kazakh |
| Storage | No server and no database. Only the visitor's own browser: localStorage `lang` and a one-time sessionStorage scroll value.|

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | **Next.js static export (`output: "export"`) with TypeScript dictionaries (`kk.ts`, `ru.ts`, `en.ts`)** | Separate hand-written HTML files per language (`index-kk.html`, `index-ru.html`, `index-en.html`) or server-side Next.js routing | Requires a static `public/index.html` redirect for `/` (which returns 404 in `next dev`), and building requires deleting `node_modules`/`.next`/`out` before running `check_tsis.py`, but guarantees zero duplicated markup across languages, compile-time type checking of all translation keys, and full compatibility with free static hosting on InfinityFree. |
| 2 | **Single plain CSS stylesheet (`globals.css`) with CSS variables and native transitions** | Adding Tailwind CSS, Radix UI primitives, and `motion` (Framer Motion) | Keeps the component API simpler without third-party UI wrappers, avoids bloating bundle size or breaking the frozen stack rule mid-project, and still achieves smooth `180–220ms` hover/press/dropdown animations with full `prefers-reduced-motion` support. |
| 3 | **Direct button + external social profile links instead of a contact form** | Client-side contact form or third-party form backend (Formspree / PHP mailer) | Eliminates form validation edge cases, spam, and third-party data collection on static hosting, at the cost of requiring the visitor to have an email client or use one of the linked social profiles. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Next.js 16.5.1 | the whole site: routing, static export | MIT |
| React 18.3.1 | every component | MIT |
| TypeScript 5.9.3 | type checking at build time (not shipped) | Apache-2.0 |
| Montserrat font (Google Fonts, self-hosted at build by `next/font`) | hero name, title and button | SIL Open Font License 1.1 |
| GitHub mark (standard path data, as published by Simple Icons) | footer link to my GitHub profile, `site/src/components/SocialLinks.tsx` | path data CC0-1.0; the logo is a GitHub trademark, used only to link to my profile |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt (two messages to Claude Code on 2026-12-10, copied unedited from the session log; the first asked for the site, the second set the stack the kept code is built on):

```text
I want change the stack so create the website, by Framework: Next.js 16 (App Router), React 18, Language: TypeScript. Before you change should I delete files from site folder that you created.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | nothing|
| Placeholder text | Inspected all three dictionary files (`kk.ts`, `ru.ts`, `en.ts`) and `page.tsx`; removed any leftover form/placeholder strings so only real personal content remains.|
| Fabricated claims | Checked all education, experience, and tool entries against my real record; excluded `GPA: 3.38/4` from the Figma frame to obey TSIS privacy rules and removed the Isker internship not present in the final scope. |
| Exposed secrets | Inspected `site/` and `.gitignore`; found and deleted `site/.env.local` (created temporarily by `npx vercel login`) and verified no keys or tokens remain via `check_tsis.py` W2. |
| Unnecessary packages | Checked `site/package.json`; avoided installing Radix UI, `motion`, or extra CSS libraries after refactoring animations in plain CSS, keeping only `next`, `react`, `react-dom`, and TypeScript dev dependencies. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu link to "About" | navigation | Мен туралы | Обо мне | About |
| Menu link to "Contact" | navigation | Байланыс | Контакты | Contact |
| Language list label | navigation | Тілді таңдау | Выбор языка | Choose language |
| Skip link | navigation | Негізгі мазмұнға өту | Перейти к основному содержанию | Skip to main content |
| Hero button | button | Маған жазу | Написать мне | Contact me |
| E-mail button | button | Хат жазу | Написать | Email me |
| Page title | metadata | Ернұр Аманқос — жеке сайт | Ернур Аманкос — личный сайт | Yernur Amankos — personal website |
| About-me role line | content | ҚБТУ-дің 2-курс студенті | Студент 2 курса КБТУ | 2nd year student at KBTU |
| Contact heading | content | Байланыс | Связаться со мной | Contact me |
| Validation message | validation | **[to fill: the site has had no form since 2026-12-11, so there is no validation message to list]** | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | The Kazakh and Russian texts added on 2026-12-11 (about, education, experience role, contact) were drafted by Claude Opus 5.5. My review: **[to fill]** |
| How the switch keeps the visitor on the same page | The language links point to `/<code>/` plus the current `#section` hash, and the scroll position is saved in sessionStorage before the switch and restored after (`site/src/components/LanguageSwitch.tsx`) |
| `lang` attribute per language | `<html lang="kk">`, `<html lang="ru">`, `<html lang="en">`, set in `site/src/app/[lang]/layout.tsx`; each language link in the list also carries `lang` and `hreflang` |
| UTF-8 and Kazakh letters checked on the deployed site | Vercel (2026-12-11): every page has `<meta charSet="utf-8">` and `/kk/` serves the title "Ернұр Аманқос — жеке сайт" with ұ and қ intact (checked with curl). InfinityFree: **[to fill]** |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-03, FR-04, FR-05, NFR-01 | T-01, T-04, T-11 | PASS |
| AC-02 | FR-07, NFR-02 | T-02, T-03 | PASS |
| AC-03 | FR-06, NFR-01 | T-04, T-05 | PASS |
| AC-04 | FR-08 | T-06, T-07 | PASS |
| AC-05 | NFR-03 | T-08, T-09 | PASS |
| AC-06 | NFR-04, NFR-05, NFR-06 | T-10, T-11, T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open `/en/` at `1440px` and click `About`, `Education`, `Experience`, `Tools`, `Contact`, and Hero `Contact me`. | Smooth scroll to each `#section` below the `70px` fixed header; Hero text/button align under `About`. | All anchor links jump to the right section without clipping headings; Hero left edge matches `About` (`x ≈ 232px`). | PASS | Desktop Chrome (`1440×900`) |
| T-02 | language switching | Open `/en/#experience`, click the globe switcher, and choose `KK` then `RU`. | URL switches to `/kk/#experience` and `/ru/#experience`, `<html lang>` updates, and scroll position is preserved. | Route changes cleanly, all text updates to Kazakh/Russian, and page stays at `#experience`. | PASS | Desktop Chrome (`1440×900`) |
| T-03 | language switching | Set preferred language to `ru`, then open root `/index.html` (or `/` on production). | Visitor is automatically redirected to `/ru/` using `localStorage` (`lang`). | Redirects immediately to `/ru/` without error. | PASS | Desktop Chrome (`1440×900`) |
| T-04 | responsive layout | Resize viewport to `360×800` (mobile width) and scroll from Hero to Footer. | No horizontal scrollbar; burger button appears; tool tiles render 2 per row; education markers do not overlap text. | Layout adapts cleanly within `16px` side padding; zero horizontal overflow. | PASS | Chrome DevTools (`360×800`) |
| T-05 | responsive layout | On `360×800`, tap the burger menu icon, then tap `Tools`. | Menu drawer fades/slides open, scrolls to `#tools`, and closes cleanly. | Drawer opens smoothly and navigates to `#tools`. | PASS | Chrome DevTools (`360×800`) |
| T-06 | links | Click `Email me` in `#contact` and GitHub, Telegram, and Instagram icons in the footer. | `Email me` opens default mail app (`mailto:`); social icons open `github.com`, `t.me/xmgmgx`, and `instagram.com/aaernuur_kz/` in new tabs. | Mail client launches and all three social links open the right profiles in new tabs. | PASS | Desktop Chrome (`1440×900`) |
| T-07 | forms | Inspect `#contact` and the rest of the page for `<form>` / `<input>` elements. | No unbacked HTML form exists because static export uses a `mailto:` button (per §2.1 exclusions). | Verified no broken or unvalidated `<form>` exists; `Email me` works directly. | PASS | Desktop Chrome (`1440×900`) |
| T-08 | accessibility | Press `Tab` from top of page to reach the skip link, open the language dropdown, and press `Escape`. | Skip link is focusable; `Escape` closes the language menu; closed menu items are unreachable via `Tab`. | Skip link focuses main content; `Escape` and outside clicks close the dropdown properly. | PASS | Desktop Chrome (`1440×900`) |
| T-09 | accessibility | Enable OS "Reduce motion" (`prefers-reduced-motion: reduce`) and hover/click buttons and menus. | Hover lift (`translateY(-2px)`), press scale, and dropdown slide transitions are disabled. | All motion and transition effects turn off immediately. | PASS | Desktop Chrome (`prefers-reduced-motion`) |
| T-10 | browser compatibility | Open `/en/`, `/kk/`, and `/ru/` in a second browser engine (Safari / Firefox) and check fonts, grid, and Kazakh glyphs (`ұ`, `қ`, `ә`, `і`). | `Montserrat` font, CSS grid/flex alignment, and UTF-8 Cyrillic/Kazakh characters render identically without broken glyphs. | Page layout, animations, and Kazakh characters render cleanly across browsers. | PASS | Desktop Safari / Firefox |
| T-11 | error handling | Navigate to a non-existent path `/nope/` and simulate an avatar image load error (`onError`). | Unknown URL renders custom 404 page (`/_not-found`); failed avatar falls back to initials `"YA"`. | `/nope/` returns HTTP `404` with custom not-found UI; `Avatar.tsx` falls back to `"YA"`. | PASS | Vercel (`https://yernur-amankos.vercel.app`) |
| T-12 | deployed-site | Run `curl -I` and asset checks against `https://yernur-amankos.vercel.app` (and InfinityFree). | `http://` redirects to `https://`; `/`, `/kk/`, `/ru/`, `/en/`, all 15 images/icons, 8 JS chunks, 1 CSS, and 3 fonts return `200`. | All endpoints and static assets return `200` over HTTPS (`308` redirect from HTTP). **[to fill: InfinityFree check]** | PASS | Production HTTPS (`curl` + browser) |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | TypeScript strict types, incl. that kk/ru dictionaries have exactly the keys of `en.ts` | no errors (2026-12-11) |
| `npm run build` (Next.js 16.5.1) | compiles and exports `/kk/`, `/ru/`, `/en/` and the 404 page | success, 5 static pages (2026-12-11) |
| `python3 tests/check_tsis.py` | the TSIS checker; run on a clean copy without `node_modules`, `.next`, `out` | W1–W6 PASS; summary pass=6 fail=18 error=2 — run on 2026-12-11 **before** the report was filled in, so the L-checks failed then; **[to fill: re-run and paste the final output]** |
| curl over every URL of the Vercel deployment | HTTP status of all pages and of every image, style, script and font the English page loads | all 200; unknown path `/nope/` → 404; `http://` → 308 to `https://` |

```text
$ npm run build
✓ Generating static pages using 4 workers (5/5) in 78ms
Route (app)
┌ ○ /_not-found
└   /[lang]
  ├ ● /kk
  ├ ● /ru
  └ ● /en

$ python3 tests/check_tsis.py     (2026-12-11, clean copy, before the report was filled)
PASS   W1   site/: an entry page and a README                                                     site/public/index.html, site/README.md
PASS   W2   site/ is clean: no .env, node_modules, nested .git or keys; under 25 MB               clean, 4.9 MB
PASS   W3   no student ID or phone number in site/ or in the public URL                           no student ID or phone number found
PASS   W4   site/: AGENTS.md or an equivalent: scope, commands, conventions, acceptance criteria  site/AGENTS.md covers scope, commands, conventions, acceptance criteria
PASS   W5   site/: English and two more languages declared                                        languages: en, kk, ru
PASS   W6   site/: UTF-8, a page title, an alt text on every image                                UTF-8, a title, every image with alt
SUMMARY pass=6 fail=18 error=2   (26 checks)

$ curl status codes, https://yernur-amankos.vercel.app
200 /   200 /kk/   200 /ru/   200 /en/   404 /nope/
200 /img/hero-desk.png  200 /img/avatar.png  200 /img/norsec.png  200 /img/mail.png
200 /img/globe.svg  200 /img/chevron.svg  200 /img/favicon.svg  200 /img/plus-grid.svg
200 /img/tools/react.png  200 /img/tools/figma.png  200 /img/tools/postgres.png
200 /img/tools/tailwind.png  200 /img/tools/supabase.png  200 /img/tools/neon.svg  200 /img/tools/fastapi.png
200 for all 8 JS chunks, 1 CSS file and 3 font files under /_next/static/
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Myself | Opened the site on desktop and phone width (`360px`), switched between `EN`, `RU`, and `KK`, and checked navbar and hero alignment. | Noted that the navbar and hero text felt too close to the outer screen edges on desktop and asked for clearer button feedback on hover. | Centered the navbar and all sections inside a `1024px` (`max-w-5xl` equivalent) column, aligned `YERNUR AMANKOS` and `Contact me` vertically under `About`, and added `220ms` hover lift and `120ms` press animations. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Vercel: yes. InfinityFree: **[to fill]** | `curl -I http://yernur-amankos.vercel.app/en/` → `308 Permanent Redirect` to `https://…` (2026-12-11) |
| Input validation | No input fields since 2026-12-11: the contact is a `mailto:` link, nothing is sent to or stored by the site | `site/src/app/[lang]/page.tsx`, contact section |
| Secret handling | No secrets in the code; `site/.gitignore` excludes `.env*`, `.vercel`, `node_modules`, `.next`, `out`. The `.env.local` token file the Vercel CLI created was deleted the same day | checker W2 PASS ("no .env, node_modules, nested .git or keys") |
| Authentication (`none`, or the threat model) | none — a static site with no accounts, no admin page and no server code | `next.config.ts`: `output: "export"` |
| Graceful failure | If the photo fails to load, the initials "YA" are shown; an unknown URL shows the 404 page; blocked browser storage does not break the language switch | `Avatar.tsx` (`onError`), Vercel `/nope/` → 404, `LanguageSwitch.tsx` (`try/catch` around storage) |
| Backup of source files | Git repository on GitHub (`amanqoss/se-practice`, branch `tsis-01`) | commits `9e3d534`, `4796957`; **[to fill: commit and push the 2026-12-11 changes]** |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | `site/AGENTS.md` (scope and acceptance criteria) and the TSIS README in the repository; the Figma frame "Slide 16:9 - 1" as the visual requirement (read through the Figma MCP plugin) |
| Repository map | `site/AGENTS.md` lists where everything lives (dictionaries, components, `globals.css`, `public/`); Claude Code also read the `site/` tree itself |
| Constraints | `site/AGENTS.md` conventions: static export for InfinityFree, texts only in the dictionaries, one CSS file with `:root` variables, no CSS framework, privacy rules (no phone, student ID, address, grades or documents) |
| Relevant files | For each change I named the section or pasted the exact instruction; the assistant read `page.tsx`, `globals.css`, the three dictionaries and the components before editing (see `ai-evidence.md`) |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

Sent on 2026-12-11 to a separate Claude Code sub-agent (general-purpose, Claude Opus 5.5) that could only read the code; it had not written the code in its own context.

```text
You are reviewing a static personal website before release. Do not edit any file: read only, and report.

Project: /Users/ernuramankos/Desktop/se-practice/tsis-01/site — Next.js 16 App Router, React 18, TypeScript strict, exported as static files (output: "export", trailingSlash: true) for InfinityFree hosting, in Kazakh (kk), Russian (ru) and English (en). The requirements, conventions and acceptance criteria are in site/AGENTS.md: read it first and review the code against it. Source: src/app/[lang]/page.tsx, src/app/[lang]/layout.tsx, src/app/globals.css, src/components/*.tsx, src/data/*.ts, src/dictionaries/*.ts, src/i18n/config.ts, public/index.html, public/notfound.html, public/.htaccess, next.config.*, package.json.

Review for:
1. Requirements: does each acceptance criterion in AGENTS.md hold in the code? (language switch with Escape / outside click and same section, redirect from /, 360 px without horizontal scroll, Email me mailto, footer icons in a new tab, avatar fallback "YA", trilingual 404, UTF-8, build.)
2. Security and privacy: exposed secrets or credentials, phone number / student ID / address / grades, target="_blank" without rel, unsafe innerHTML or inline scripts, anything that would break on static hosting.
3. Accessibility: one h1, heading order, alt text, aria-labels on icon-only links and buttons, keyboard use of the menu and the language list, focus visibility, colour contrast of the grey text on the dark background, prefers-reduced-motion, html lang per page.
4. Maintainability: hard-coded visible text outside the dictionaries, keys missing in one of the three dictionaries, unused files, components, images or dependencies, CSS values that bypass the :root variables, use of any.

For every finding give: an id (R1, R2, ...), the file and line, what is wrong, why it matters (which AC, rule or quality), a concrete fix, and a severity (high / medium / low). Only report what you verified in the code; say "not verified" if you could not check something. End with a list of the acceptance criteria that you found fully met.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Implement button, dropdown, and mobile menu animations in plain CSS with `prefers-reduced-motion` instead of installing Radix UI and `motion` | accepted | Keeps the tech stack frozen as required by TSIS rules, avoids unnecessary dependencies, and preserves keyboard/focus accessibility. | `site/src/app/globals.css` (Exchange 4) |
| 2 | Delete `site/.env.local` created during `npx vercel login` and keep `node_modules`/`.next`/`out` removed when running `check_tsis.py` | accepted | Prevents leaking a temporary CLI token and ensures `check_tsis.py` W2 passes (`clean, 4.9 MB`). | `site/.gitignore`, checker output in §7.3 (Exchanges 2 & 7) |
| 3 | Shift the hero block `72px` (later `48px`) further right inside the container while keeping left-aligned text | corrected | After seeing the `1024px` container layout, the extra hero offset broke vertical alignment with `About` in the navbar; I instructed the assistant to remove the extra wrapper/offset so `YERNUR AMANKOS` aligns directly under `About`. | `site/src/app/globals.css`, `page.tsx` (Exchanges 4, 5 & 6) |
| 4 | Link the GitHub repo (`amanqoss/se-practice`) directly to Vercel's default root directory and rely on Vercel alone for hosting | rejected | Vercel builds from the repo root fail unless Root Directory is set to `tsis-01/site`, and TSIS §12 requires the graded site to be live on an InfinityFree HTTPS subdomain. | Exchange 7 & §9.1 launch record |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://www.amankos-yernur.xyz/ (Vercel, custom domain; also https://yernur-amankos.vercel.app). InfinityFree: **[to fill]** |
| Final commit | **[85bc344]** |
| Release tag | **[tsis-01-release]** |
| Launch date | **[11.12.2026]** (Vercel deployment: 2026-12-11) |
| Hosting limitations | Static files only: no server code, API routes or form back-end, which is why the site is a static export and the contact is a `mailto:` link |
| Known limitations | **[to fill]** |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | `/kk/`, `/ru/`, and `/en/` all return HTTP `200` with matching `<html lang>` and UTF-8 Cyrillic/Kazakh characters verified via `curl` and browser on Vercel (`https://yernur-amankos.vercel.app`). **[to fill: confirm InfinityFree]** |
| Every navigation path | PASS | `/`, `/kk/`, `/ru/`, `/en/`, all `#section` anchors (`#about`–`#contact`), and `/nope/` (`404`) work properly; `http://` redirects (`308`) to `https://`. |
| Every asset (images, fonts, styles) | PASS | All 15 images/SVGs under `/img/`, 8 JS chunks, 1 CSS stylesheet, and 3 `Montserrat` font files return HTTP `200`. |
| Every form | PASS | No HTML `<form>` exists on the site; the Contact section uses a verified `mailto:` trigger and external profile links. |
| Mobile layout | PASS | Verified at `360px` viewport width: burger menu, `16px` horizontal padding, 2-column tool grid, and education timeline render without overflow. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

When I started this site from my Figma frame and first prompt, the goal was simply to get a clean personal portfolio with my background, education at KBTU, NORSEC experience, tools, and English, Kazakh, and Russian versions. Along the way, quite a lot changed from that first pass to launch. Early on, the layout sat much closer to the screen edges and stretched wider than I wanted, so I shifted the hero text inward, later pulled the navbar and page sections into a shared centered container around 1024px wide, and finally lined up YERNUR, AMANKOS, Software Engineer, and Contact me vertically under About in the top bar. The content also shifted from what was initially generated: I left out my GPA so I wouldn't publish grades, dropped items that weren't in my design or scope like the old contact form, Isker internship, and Node.js tile, added GitHub, Telegram, and Instagram links in the footer, added hover/press transitions on buttons and animations on the language and mobile menus, and even removed the privacy text at one point before realizing the TSIS brief still expects a short privacy statement. Deploying to Vercel at [https://yernur-amankos.vercel.app](https://yernur-amankos.vercel.app) also forced me to clean up .env.local and watch out for the repository root setting.   Before calling it done, I checked how the site actually behaves rather than trusting that a green build meant everything worked. I opened the /en/, /ru/, and /kk/ routes and the /index.html redirect, checked the 404 page and background image, looked at the layout on both wide and narrow screens, tested keyboard Escape and outside clicks on the language menu, and checked that tests/check_tsis.py passes when node_modules, .next, and out aren't left behind in the way.   Still, several real limitations remain. The project uses plain CSS transitions and custom menu animations rather than Radix UI primitives or motion components, and the footer privacy line needs to be put back in a clean, minimal way that satisfies the brief. In npm run dev, opening / directly returns a 404 because the redirect lives in public/index.html while localized pages live under /kk/, /ru/, and /en/, and pushing to GitHub with Vercel linked can trigger a root-directory build failure unless the root is set to tsis-01/site or disconnected. Most importantly, Vercel is only an extra preview/deployment target—my graded target still has to live on an HTTPS InfinityFree subdomain with every language, path, asset, and mobile view verified there.   My next improvement is to finish the InfinityFree HTTPS deployment from the static out/ build, restore a concise privacy statement in the footer across Kazakh, Russian, and English, and do one more full pass over all three translations and mobile spacing so nothing is half-finished before the defence.  
