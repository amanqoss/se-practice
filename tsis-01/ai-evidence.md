# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude Code , Claude Opus 5.5 (`claude-opus-5-5`), with the Figma MCP plugin |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | The existing `site/` (Next.js 16 static export, dictionaries kk/ru/en, `site/AGENTS.md` with conventions and acceptance criteria), the Figma file "Untitled" (frame "Slide 16:9 - 1"), my Telegram and Instagram links, and the TSIS README in the repository |

### Prompt

```text
Let's return to out website "Personal website". So I did some changes in figma, you can go through check it. Build like that as shown in figma, at the end in footer section add github, telegram, instagram icons I will povide you link for them. instagram: https://www.instagram.com/aaernuur_kz/, telegram: https://t.me/xmgmgx, github you know. And figma illustration website: https://www.figma.com/design/MBIrv393KBmiY5hy73dg0R/Untitled?node-id=0-1&m=dev&t=xyulnEvWCbgc3DZR-1
```

### Response

```text
I rebuilt the site to match your Figma frame, and the footer now has GitHub, Telegram and Instagram icons. The build passes, and I compared screenshots against the Figma render at 1920px and 360px. Nothing is committed yet.

**What changed, section by section:**
- **Header:** a 70px translucent bar with the menu on the left. The language button on the right is now the grey globe, "EN" and a small down arrow, all taken from your Figma file.
- **Hero:** same desk photo as before. Name, title and "Contact me" button use your new sizes.
- **About me:** the round photo from Figma, with "2nd year student at KBTU" and your new description.
- **Education:** a dashed grey line with square markers, and both degrees with the dates from Figma.
- **Experience:** one card with the NORSEC logo, a white left edge, your three bullet points and the four tags.
- **Tools:** seven tiles using your icons: React, Figma, PostgreSql, Tailwind css, Supabase, Neon and FastAPI. Node.js is no longer shown.
- **Contact me:** the "+" grid background, your two lines of text and a white "Email me" button that opens the visitor's mail app.
- **Footer:** a grey line, then the copyright on the left and the three icons on the right. Each icon opens your profile in a new tab and turns white on hover.

All the new text is translated into Kazakh, Russian and English. I wrote the Kazakh and Russian versions myself, so please read them through.

**Where I didn't follow the Figma exactly:**
1. **GPA is left out.** The design shows "GPA: 3.38/4", but your TSIS rules say never to publish grades, so including it could cost you points. It's a one-line change if you want it back.
2. **The privacy statement is still there,** as small text in the footer. Your design doesn't have it, but the TSIS rules require one.
3. **The old contact form is removed,** since the design only has the "Email me" button. Your `report.md` mentions testing forms, so check that it still matches the site.
4. **The Isker internship is removed,** because the design only shows Norsec.

I also updated `AGENTS.md` to describe the new design and replaced the form rule with checks for the email button and the footer icons. The old `public/img/photo.jpg` is no longer used and can be deleted.

I didn't run `tests/check_tsis.py`, because it needs `node_modules`, `.next` and `out` deleted first. Run it before you submit:
~~~
rm -rf site/node_modules site/.next site/out && python3 tests/check_tsis.py
~~~
After that, `npm install && npm run build` brings the site back, and you upload the contents of `out/` to InfinityFree as before.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

So at the first time Claude code did all stuff correctly but some things need to specify for him. So let me write by sections.
What was right: The assistant rebuilt every section from the Figma frame and added the three footer icons with my links. It did not just copy the design blindly: it left out "GPA: 3.38/4" because the brief says never to publish grades, and it kept a privacy statement because the brief requires one. It also listed everything it changed or removed, so I could check each point.
What was wrong or risky: It removed the contact form and the Isker internship only because they were not in the design, without asking me first. It wrote the Kazakh and Russian texts itself, so they are machine text until I review them. It did not run tests/check_tsis.py, so "the build passes" does not mean the checker passes.
What I used: The new layout and texts, the footer icons, the decision to leave out the GPA, and the updated AGENTS.md.
What I changed: I corrected the kk/ru translations whether the words was written informally.


---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude Code, Claude Opus 5.5 |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | Follow-up in the same session; the assistant had read `site/AGENTS.md` (checker commands) and `tests/check_tsis.py` (check W2) |

### Prompt

```text
node-modules should leave like that?
```

### Response

```text
Only when you run the checker. `tests/check_tsis.py` fails the W2 check if `site/node_modules` exists on disk, even though git ignores it and it never gets committed. Deleting it is safe, because it's just downloaded packages and `npm install` brings it back.

Since the same command also deletes `out/`, this order works best:

1. **Build and deploy first:**
   ~~~
   cd site && npm run build
   ~~~
   Then upload the contents of `site/out/` to InfinityFree `htdocs/`.

2. **Then clean up and run the checker:**
   ~~~
   cd .. && rm -rf site/node_modules site/.next site/out && python3 tests/check_tsis.py
   ~~~

3. **To keep working on the site afterwards:**
   ~~~
   cd site && npm install && npm run dev
   ~~~

If you type `! <command>` in the prompt, it runs here and I can see the checker's output and fix anything that fails.
```

### My evaluation

What was right: The answer is correct and short. It explained why node_modules must be deleted (the checker's W2 check fails if the folder exists, even though git ignores it) and that this is safe because npm install brings it back. It also gave a sensible order: build and upload out/ first, then clean up and run the checker, then reinstall.

What was wrong or risky: The tip about typing ! <command> only works inside Claude Code's prompt, not in a normal terminal. The commands also depend on the current folder: step 2 starts with cd .., which only works if you are still inside site/ from step 1.

What I used: The order of the three steps, to run the checker without breaking my local setup.

What I changed: Nothing in the repository; this exchange only explained how to handle node_modules.

How I verified: I ran the checker after deleting the folders.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude Code, Claude Opus 5.5 |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | The log line from `npm run dev` after opening `http://localhost:3000/`; the assistant already knew `site/public/index.html` (the redirect page) and the `[lang]` route |

### Prompt

```text
 GET / 404 in 996ms (next.js: 892ms, application-code: 104ms)
```

### Response

```text
That 404 is expected in dev mode and nothing is broken.

The site has no page at `/`. The real pages are `/kk/`, `/ru/` and `/en/`. The redirect from `/` lives in `public/index.html`, and `next dev` doesn't serve that file at `/`.

Open one of these instead:
- http://localhost:3000/en/
- http://localhost:3000/ru/
- http://localhost:3000/kk/

To test the redirect itself, open http://localhost:3000/index.html. It sends you to your last chosen language, or to your browser's language.

On InfinityFree, `/` works normally, because Apache serves `index.html` for it.
```

### My evaluation

What was right: I only pasted one log line, and the assistant found the cause from what it already knew about the project: there is no page at / in the app, and the redirect lives in public/index.html, which next dev does not serve at /. It told me it is not a real bug and gave me the URLs to open instead, plus how to test the redirect itself.

What was wrong or risky: It said that on InfinityFree / "works normally, because Apache serves index.html". That is a claim about the hosting, not something it tested, so I had to check it on the deployed site myself.

What I used: The explanation and the local URLs /en/, /ru/, /kk/ and /index.html.

What I changed: Nothing; no code change was needed.

How I verified it: I opened the localhost:3000 and index.html, after reviewing I indentified on the public URL and it redirected to a language.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude Code, Claude Opus 5.5  |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | A pasted instruction text; `site/src/app/globals.css`, `site/src/app/[lang]/page.tsx`, the three dictionaries, `site/AGENTS.md`, `site/README.md` |

### Prompt

```text
Move the hero block (YERNUR AMANKOS, Software Engineer, and the Contact me button) slightly inward toward the center on desktop (increase its left offset by ~64px–80px inside the container). Keep left-aligned text inside the block rather than full center alignment, and avoid overly large offsets on mobile screens so text is not cramped. Add smooth animations for buttons (including Contact me and other buttons across the site) with a ~200–250ms ease-out transition: subtle lift (translateY(-2px)), smooth background/border/shadow change on :hover, and a subtle press effect on :active. Use AnimatePresence where needed for smooth mount/unmount transitions while preserving full Radix UI accessibility (focus management, Escape, outside click) and respecting reduced motion (useReducedMotion). Keep transitions crisp and subtle (~150–220ms, smooth easeOut or gentle spring without excessive bounce). Dialog: smooth opacity fade on the backdrop/overlay and subtle content entrance (opacity: 0 -> 1, slight scale around 0.96 -> 1, and y: 8 -> 0). DropdownMenu: smooth open/close transition (opacity, slight scale, and directional slide). HoverCard & Tooltip: clean fade + minor scale or 4–6px shift without flicker. Remove privacy-related text and links (such as Privacy Policy) while keeping the rest of the footer intact.
```

### Response

```text
I've moved the hero text inward, added hover and press animations to the buttons, animated the language menu, and removed the privacy text. The build passes and the privacy text no longer appears in the built page.

**One thing to decide:** the TSIS brief (slide 10) lists "a short privacy statement" as required content, so removing it may cost points. I took out the privacy paragraph and the "Privacy" link as you asked. I can bring it back as one small muted line in the footer if you want.

- **Hero:** the name, title and "Contact me" button now start 72px further in on a 1920px screen. The text is still left-aligned. The offset shrinks on smaller screens and is zero on phones, so nothing gets cramped. I checked it at 1920px.
- **Buttons:** "Contact me", "Email me", the footer social icons, the tool tiles, the language button and the mobile menu button all animate the same way:
  - Hover: they lift 2px, with a smooth change of background, border and shadow over 220ms (ease-out).
  - Click: a small press effect (shrinks slightly and the shadow goes away) over 120ms.
- **Language dropdown:** it now fades in, grows slightly and slides down 6px from its top-right corner over 180ms. Closing reverses it. Escape and clicking outside still close it, and hidden menu links still can't be reached with Tab.
- **Mobile menu:** a short fade and slide when it opens.
- **Reduced motion:** if the visitor's system has "reduce motion" turned on, all transitions, animations and the lift and press effects are switched off.

**Not done as written:** the request mentions Radix UI, AnimatePresence and `useReducedMotion`. Those belong to libraries this site doesn't use. It also has no Dialog, HoverCard or Tooltip, and the language dropdown is its only pop-up. Your TSIS brief says the stack is frozen once chosen, so I did everything in plain CSS and added no packages.

The privacy keys are also removed from all three language files, and I updated the site's `AGENTS.md` and `README.md` to match (the README still mentioned the old contact form and Isker).
```

### My evaluation

What was right: It did the parts that fit my site: the hero offset, the hover and press effects on all buttons, the animated language menu, and turning animations off for "reduce motion". It correctly refused the parts that did not fit: my prompt asked for Radix UI, AnimatePresence, Dialog, HoverCard and Tooltip, which my site does not use, and adding them would change the stack, which the brief says is frozen. It did everything in plain CSS with no new packages.

What was wrong or risky: My prompt was too generic: I pasted an instruction written for a different stack, so half of it could not be applied. The assistant also warned that removing the privacy statement may cost points, because the brief lists it as required content, but it still removed it because I asked. That decision is mine, and I need to [FILL IN: keep it removed and explain why / bring back one short line].

What I used: The CSS animations, the hero offset and the updated AGENTS.md and README.md.

What I changed: restored the privacy line

How I verified it: I hovered and clicked each button; opened and closed the language menu with Escape and an outside click; turned on reduce motion in the OS and checked that the effects stopped.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude Code, Claude Opus 5.5 |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | A pasted layout instruction; `site/src/app/globals.css` (the `.container` and `.header-inner` rules), `site/src/app/[lang]/page.tsx` |

### Prompt

```text
Right now, the navbar and main page sections sit too close to the viewport edges or stretch too wide. Update the layout so the navbar and main content live inside a single centered container with comfortable side margins and aligned vertical edges.

Please apply these changes:

Shared centered container:

Wrap the navbar and all main sections (Hero, About me, Education, Experience, Tools, Contact, etc.) in a consistent centered container (e.g., max-w-4xl or max-w-5xl with mx-auto and responsive horizontal padding such as px-4 sm:px-6).

Center the container horizontally on the screen, while keeping body copy, headings, and lists left-aligned inside that container (do not apply text-center to multi-line content).

Aligned navbar and page column:

Give the navbar inner wrapper the same max-width and horizontal padding as the page sections below so its left and right edges align cleanly along the same vertical lines.

Responsive spacing:

Keep clean horizontal padding on smaller/mobile viewports so content never touches the screen edges or feels cramped.
```

### Response

```text
The navbar and all the sections now sit in one centered 1024px column (the same width as Tailwind's `max-w-5xl`). The build passes, and I checked screenshots at 1440px and 360px.

- **Shared container:** the navbar and every section use the same column, with the same width and side padding. At 1440px, the "About" link and the section headings start on the same line, and the "EN" button and the last tool tile end on the same line. Section backgrounds still run edge to edge; only the content is limited.
- **Side padding:** 16px on phones and 24px from 640px up, like `px-4 sm:px-6`. Content never touches the screen edges.
- **Left-aligned text:** all text is left-aligned. "About me" was the only centered block on mobile and now lines up on the left.

A few things changed so they'd still fit the narrower column:
- **Hero inset:** the extra space before your name is now up to 48px instead of 72px, so it still looks part of the column. I can remove it completely if you want the name to line up exactly with the headings below.
- **Tools:** the seven tiles now stretch to fit, so they still sit in one row on desktop. Their text is 18px instead of 20px. On phones they show two per row.
- **About me:** the space between the photo and the text is now at most 64px instead of 130px.
- **Education on mobile:** the grey markers used to overlap the school names. The line and markers now sit closer to the left edge with a clear gap before the text.

These are all CSS changes in `site/src/app/globals.css`, plus one wrapper in the hero.
```

### My evaluation

What was right: It translated my Tailwind-style wording (max-w-5xl, px-4 sm:px-6) into the plain CSS my site uses: one 1024px column with 16px padding on phones and 24px from 640px up. It checked the alignment at 1440px and 360px and fixed a real mobile bug on the way: the Education markers overlapped the school names.

What was wrong or risky: To fit the narrower column it changed things I had not asked for: the hero inset (72px to 48px), the tool tile text (20px to 18px) and the gap in About me (130px to 64px). It listed them all, which is good, but each one is a design change I have to accept or undo.

What I used: The shared container and the side padding.

What I changed: Nothing chenged

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude Code, Claude Opus 5.5 |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | `site/src/app/globals.css` (`.hero-inner`), `site/src/app/[lang]/page.tsx` (hero markup) |

### Prompt

```text
Same vertical alignment for hero texts and button: align YERNUR AMANKOS, Software Engineer, and the Contact me button along the exact same left vertical line (no offset differences between the name, role title, and button).

Align with About in the navbar: position that shared left edge so it lines up vertically with About in the navbar above.
```

### Response

```text
YERNUR, AMANKOS, "Software Engineer" and the "Contact me" button now start on the same vertical line as "About" in the navbar. In the screenshot at 1440px width, all five start at about x = 232px.

To do this, I removed the extra left padding I had added to the hero earlier, along with the wrapper around it. The hero text now sits directly in the same container as the navbar, so the two stay aligned at every screen width. The build passes.
```

### My evaluation

What was right: It found the simplest fix: remove the extra left padding and the wrapper, so the hero sits in the same container as the navbar. It gave a measurable result (all five elements start at about x = 232px at 1440px width).

What was wrong or risky: This undid the hero offset that the same assistant added in Exchange 4 and reduced in Exchange 5. The offset was my own request, so the problem was mostly my unclear plan, not the AI; three exchanges changed the same thing.

What I used: The aligned hero.

What I changed: Nothing beyond the assistant's change.

How I verified it: I checked in the browser at several widths that the name, title and button line up with "About".

---

## Exchange 7

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation (deployment) |
| Tool and model | Claude Code, Claude Opus 5.5, Vercel CLI 69.0.0 run by the assistant |
| Date | 11.12.2026 |
| Context given (files, requirements, constraints) | `site/` (static export, `next.config.ts`), `site/.gitignore`; I logged in to Vercel myself with `npx vercel login` between the two prompts |

### Prompt

```text
So I'm gonna deploy this personal website to the host vercel. I'm not yet verified to the vercel.
```

### Response

```text
The Vercel CLI isn't installed here and needs you to sign in, which I can't do for you. Run this in the prompt:

~~~
! cd site && npx vercel login
~~~

Pick how to log in (GitHub, email, etc.) and finish in the browser that opens. Tell me when it's done. I'll then deploy the `site/` folder to production with `npx vercel --prod`. The site is a static Next.js export, so Vercel builds it with `npm run build` and needs no extra settings. `/kk/`, `/ru/` and `/en/`, the redirect from `/`, and the 404 page all work there as they do now.

One thing to keep in mind: your TSIS brief requires the graded site to be live on an **InfinityFree** subdomain over HTTPS. Vercel is fine as an extra or for preview, but keep the InfinityFree upload too. If you put the Vercel link in `submission.yml` or `report.md`, check that the brief allows it.
```

### Prompt (follow-up)

```text
It's done I'm verified
```

### Response (follow-up)

```text
Your site is live on Vercel at **https://yernur-amankos.vercel.app**.

I checked it after deploying:
- `/`, `/en/`, `/kk/` and `/ru/` all load, and so does the background photo.
- `/` sends visitors on to a language page.
- An unknown address shows your 404 page.
- The English page has the right title.

**Two things you should know:**

1. **The GitHub repo is now connected to Vercel.** Linking the project hooked it up to `amanqoss/se-practice` without asking first. From now on, pushing to GitHub will try to build the site, and those builds will fail: Vercel looks at the top of the repo, but the site is in `tsis-01/site`. To fix it, go to the project's Settings → Build and Deployment on vercel.com and set **Root Directory** to `tsis-01/site`. If you don't want deploys on every push, disconnect the repo under Settings → Git instead.
2. **I deleted a token file.** Linking also created `site/.env.local` with a short-lived Vercel login token. It isn't needed to deploy and would make your TSIS checker fail its "no .env files" check, so I deleted it. A `site/.vercel/` folder was created too. It's git-ignored and only stores which project the folder is linked to.

To deploy again after changes:
~~~
cd site && npx vercel deploy --prod
~~~

Your TSIS brief still requires the graded site on InfinityFree, so keep uploading `out/` there as well.
```

### My evaluation

What was right: It did not try to log in for me; it asked me to sign in to Vercel myself. After deploying it checked /, all three languages, the photo, the redirect and the 404 page. It also reminded me twice that the brief requires the graded site on InfinityFree, so Vercel is only an extra.

What was wrong or risky: Linking the project connected my GitHub repository amanqoss/se-practice to Vercel without asking me first. Every push now starts a build that will fail until I set the Root Directory to tsis-01/site or disconnect the repo. It also created site/.env.local with a login token; the assistant deleted it, which was right (a committed token or .env file breaks the rules and the checker's W2 check), but I need to make sure it was never committed.

What I used: The Vercel deployment as a second copy of the site.

What I changed: disconnected the repo in vercel settings.

How I verified it: pened https://yernur-amankos.vercel.app in all three languages and on a phone.
