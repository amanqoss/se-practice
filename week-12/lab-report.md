# Week 12 — Lab report

**Name:** Yernur
**Group:** Monday: 16:00 - 19:00
**Date:** 08.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 855c3db |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Node-RED with FlowFuse Dashboard, locally installed |
| Assistant (tool) | OpenAI Codex |
| Its exact model (with its version, or `not displayed`) | GPT-6 sol |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 7c829d1 (published Week 11 source) |
| The availability function (file and name) | app/src/booking.ts — availabilityReason and canBook |
| The booking data the page holds now | Room A-101 has one interval, 10:00–11:00 (600–660 minutes). |
| The behaviour I expect, in one sentence | With now at 09:00 and the room unblocked, 11:00–12:00 should be available because it only touches B1. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
npm test
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /workspace/scratch/266377f4e4f8/wk12repo/week-12/app

 ✓ src/booking.test.ts (24 tests) 7ms
 ✓ src/explain.test.ts (12 tests) 14ms

 Test Files  2 passed (2)
      Tests  36 passed (36)
   Start at  17:25:46
   Duration  345ms (transform 76ms, setup 0ms, collect 90ms, tests 21ms, environment 0ms, prepare 136ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

The original page shows Available for 11:00–12:00, a single existing booking and the optional Explain availability button.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start and duration for Room A-101 and see whether it is free, so that I can choose an interval without changing the timetable.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare start and now on submit. | Compare the two time fields in the flow. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Check the duration before rendering a result. | Reject zero, fractional and over-limit durations with the contract code. |
| SC3 | Overlapping bookings are unavailable. | Check the interval against both bookings with strict inequalities. | Use the same strict interval comparisons against the two flow records. |
| SC4 | Blocked room is unavailable. | Map the blocked checkbox to room_blocked. | Read the form’s Boolean room-status field. |
| SC5 | Display a clear decision without changing existing bookings. | Display isAvailable, reasonCode and message alongside the read-only schedule. | Display the three outputs on the dashboard alongside the fixed bookings. |
| SC6 | Invalid input receives understandable feedback. | Show a reason-specific plain-text message including on invalid input. | Display a validation message in a text widget. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | same-day HH:MM | time input | start field on dashboard form |
| `durationMinutes` | whole minutes; 1–120 for success | duration input | duration field on dashboard form |
| `roomBlocked` | yes / no | checkbox | Boolean form control |
| `now` | same-day HH:MM | time input | current-time field on form |
| `bookings` | fixed same-day intervals B1 10:00–11:00 and B2 14:00–15:00 | module data, read-only list | flow data, read-only schedule |
| `isAvailable` | Boolean | check result | result text widget |
| `reasonCode` | available, overlap, room_blocked, invalid_time, past_time, too_long | result code | reason code text widget |
| `message` | plain text | visible explanation of decision | message text widget |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | src/requestWindow.ts — clockMinutes, durationValue, requestWindowFailure | Converts strings into minutes, checks the same-day window and applies past/length precedence. |
| Availability calculation | src/booking.ts — checkAvailability and evaluate | Applies the blocked and strict overlap tests, returning the Boolean, code and message. |
| UI display | src/App.tsx — App | Submits the form and renders the result, both bookings and the optional explanation. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in /workspace/scratch/266377f4e4f8/wk12repo/week-12/app (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Attached contract: /workspace/scratch/266377f4e4f8/wk12repo/week-12/README.md §3 and the frozen lab-report.md §3 and §6 in that directory.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented all six acceptance criteria for Room A-101. `npm test` passed 58 tests, including 22 new contract tests. `npm run build` succeeded. Neither run required a debugging change.

| Changed file | Purpose |
| --- | --- |
| `src/requestWindow.ts` | Parses clock times and whole-minute durations, validates same-day boundaries, and applies the required error precedence. |
| `src/booking.ts` | Checks requests against the two fixed bookings and returns `isAvailable`, `reasonCode`, and `message`. |
| `src/App.tsx` | Displays the four input controls, read-only schedule, and decision. Editing an input clears the previous decision. |
| `src/index.css` | Arranges the form and timetable for desktop and narrow screens. |
| `src/availability.test.ts` | Exercises T1–T8, malformed input, midnight boundaries, rule precedence, and conflicts with B2. |

The checker uses a supplied current time and a fictional, single-day schedule. It creates no reservations. The optional explanation uses a local mock.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| src/requestWindow.ts | Parse times and durations and order window errors. | accept | Read the branches. Probes returned available for 23:30 + 30 and invalid_time for +31. |
| src/booking.ts | Share the rule evaluator with the older public functions. Add B2. | accept | The 36 baseline tests passed. T2 identified B1, and an additional 14:15 request hit B2. |
| src/App.tsx | Replace end time with duration. Display all three outputs. | accept | T1 and T2 returned the exact codes and distinct messages in Chromium. |
| src/index.css | Style the form and stack panels on small screens. | accept | The 375 px browser also measured a 375 px document width. |
| src/availability.test.ts | Cover T1–T8, midnight and combinations of invalid inputs. | accept | Read the expected values against the frozen table. Reran the tests and build independently. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

code-desktop.png shows T1 with the available interval at 1152 px. code-narrow.png shows T2 and its conflicting booking at 375 px. The two panels stack on the phone. Chromium measured 375 px for both viewport and content.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Node-RED 5.0.10 + FlowFuse Dashboard 1.38.0 |
| Plan (must be a free one: say so) | Free local open-source editions, Apache 2.0. No account, subscription or hosting charge during this run. |
| Built-in AI used (`no`, or `yes` and for what) | no. Codex prepared the declarative export externally and ran it in the builder. |
| Export (what is in `lowcode/`) | lowcode/flows.json, settings.cjs, package.json, package-lock.json and README.md. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Dashboard form time field named start. |
| Duration control | Text field named durationMinutes. The flow validates the raw value. |
| Room-status control | Checkbox named roomBlocked. An unchecked control means false. |
| Current-time control | Time field named now. Enter 09:00 for the shared cases. |
| Bookings data (where B1 and B2 live) | The BOOKINGS tab property contains two JSON records with minute endpoints and display labels. Both form checks and the displayed schedule read it. |
| Availability workflow (the rules, in order) | A Change node normalizes inputs. Five Switch nodes check invalid input, past time, excessive duration, blocked status and overlap. The final route is available. Six Change nodes set the Boolean, code and message. |
| Expressions or scripts (paste each one) | The JSONata expressions in execution order are transcribed below directly from flows.json. It contains no Function node. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| none for SC1–SC6 on submission | All eight browser cases passed. Initial time controls were blank on a fresh page, so the runner entered 09:00 explicitly each time. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

The form, flow, schedule and result widgets ran in the local builder. No acceptance result was simulated. The fixture is fictional. The previous decision stays visible while a new request is being edited, until Check availability is pressed again.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | true · available · Room A-101 is available 11:30–12:30. | PASS | true · available · Room A-101 is available for this interval. | PASS |
| T2 | 10:30, 60 min | Unavailable · overlap | false · overlap · Overlaps the existing booking 10:00–11:00. | PASS | false · overlap · The requested interval overlaps an existing booking. | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | false · room_blocked · Room A-101 is blocked. | PASS | false · room_blocked · Room A-101 is blocked. | PASS |
| T4 | 11:30, 0 min | validation error · invalid_time | false · invalid_time · Enter a positive whole number of minutes. | PASS | false · invalid_time · Enter valid times and a positive whole duration ending by 24:00. | PASS |
| T5 | 11:30, 121 min | validation error · too_long | false · too_long · A booking can last at most 120 minutes. | PASS | false · too_long · A booking can last at most 120 minutes. | PASS |
| T6 | 08:00, 30 min | validation error · past_time | false · past_time · Choose a start time later than the current time. | PASS | false · past_time · Choose a start later than the current time. | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · available | true · available · Room A-101 is available 13:00–14:00. | PASS | true · available · Room A-101 is available for this interval. | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · unchanged | B1 10:00–11:00 · B2 14:00–15:00 | PASS | B1 10:00–11:00 · B2 14:00–15:00 | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 4 | 1 |
| Debugging | 0 | 1 |
| Testing | 0 | 1 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Read the TypeScript diff and rerun named Vitest cases. | Trace the five Switch nodes in the editor and compare JSONata and wires in flows.json. |
| How it is exported | Source and lockfile in Git. Vite builds static files under dist/. | Copy the flows, settings and package lock. Install the runtime and open the local dashboard. |
| How it is version-controlled | Git tracks source and test changes line by line. | Git tracks JSON, widget settings and wires as node IDs. Layout edits also appear in diffs. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both pages passed T7 at the exact start of B2. | measured |
| The named TypeScript cases make precedence changes easier for me to review than following wires and cross-referencing node IDs. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Inspect JSX, flow constants and widget bindings. Submit malformed values. | ok | ok | Both returned invalid_time for abc, −5 and literal inert HTML. The displayed messages contain no submitted text. |
| Permissions and public sharing | Check listener and editor access on the local builds. | ok | issue | The code preview used 127.0.0.1. The dashboard also binds to loopback, but the local /flows editor API returned HTTP 200 without authentication. |
| Secrets | Inspect the submitted sources, export, images and checker A2. | ok | ok | The supplied files show fictional intervals and configuration. No credentials or runtime user directory were included. These checks cover the submitted files. |
| Connector access | Inspect imports, flow node types and browser HTTP request origins. | ok | ok | The only observed HTTP origins were the individual loopback servers. The flow reads local BOOKINGS. The code reads a local array. No external data connector was configured. |
| Dependency and platform updates (SCA) | Run npm audit --json against both package locks. | issue | issue | Code had 5 flagged packages (2 moderate, 1 high, 2 critical). The builder had 26 (18 moderate, 8 high). Audit JSON is in evidence/. The maintainer must update both local installations. Reachability was not established. |
| Safe manual runtime checks (DAST) | Enter abc, -5 and inert markup through each local browser form, using browser automation. | ok | ok | All three produced false and invalid_time with a readable message. No dialog appeared. No external system was tested. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | Section 6 and the two browser observation logs. |
| Build and repair time | 4 min | 2 min | Implementation plus debugging, using the rounded phase values in §7.1. |
| Customization | TypeScript distinguishes which existing booking conflicted. | Separate Switch and Change nodes can be edited in the visual flow. | T2 identifies 10:00–11:00 in the code message. The dashboard returns a generic overlap message. |
| Security controls | Local static preview and plain text results. | Loopback listener with a locally accessible, unauthenticated editor. | See the local access probe and npm audit counts in §8. |
| Versioning / portability | Vite emitted static assets. Git tracks the source and Vitest suite. | JSON export needs Node-RED and the FlowFuse Dashboard package. | Build command succeeded. The flow ran on the pinned runtime. Cross-platform imports were not tested. |
| Ongoing cost | No payment for this local run. | No payment for this local run. | No paid service or API was used. Hosting and future maintenance costs were not measured. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached: /workspace/scratch/266377f4e4f8/w12qa/compare-input.md (the common contract, test observations, effort, security checklist and matrix).
```

The answer, unedited:

```text
Comparison grounded in the supplied sections: both pass T1–T8 (8/8), including the interval ending at B2’s start, and the visible schedule matches before/after one sequential session. Low-code keeps an obsolete Available decision after a 60→0 edit until resubmission; code clears it. T2 gives conflicting booking time only in code. Verification: pair before-edit/after-edit/resubmit captures; extend the common suite to start=now, 120 min, B2 interior, starts when a booking ends, an end exactly at/after midnight, fractional minutes and competing rule priorities. For an assertion about persisted data, obtain before/after stored schedules or write logs; T8 covers the visible schedule.
Maintainability: named Vitest cases/TS diffs vs five Switch nodes, JSONata and wire IDs with possible layout noise. Preference is an impression. Verify with a matched rule change, resulting diffs, regression results and measured review effort. Portability: Vite static build and pinned Node-RED/FlowFuse flow both ran locally; test clean deployments/imports using locked dependencies and run T1–T8. Cost: code 216s implementation+debug, low-code 142s, a measured difference of 74s; rounded table 4 vs 2 min. Four phase totals 280s vs 275s, with setup/implementation overlapping and shared harness charged to low-code. This is not student time or lifecycle TCO; measure repeated work, recurring hosting/usage/licenses/maintenance under matched assumptions.
Security: both rejected the three sampled malformed values; inspect rendering paths and broaden benign fixtures before extrapolating. Both listeners loopback; low-code unauthenticated local GET /flows returned 200; network/public reach and write access unproven. Obtain deployment bind/access policy and role-based read authorization test outputs. Audits flagged code 5 (2 moderate/1 high/2 critical), low-code 26 (18 moderate/8 high); counts do not establish reachability or a security winner. Verify production dependency inventory, paths/advisory conditions, post-update audits and regressions. No credentials found in submitted artifacts and only loopback origins observed; verify actual deployment configuration, export contents, runtime credential handling and connector/egress records for any broader claim. A low-code runtime does not confer security.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds pass T7 and preserve the visible bookings in T8. | Compared the T7 Boolean and reasonCode in both browser logs and compared the before/after schedule strings. Both records were identical through T8. | confirmed |
| Only code identifies the conflicting booking time in T2. | Read both T2 messages. React displayed 10:00–11:00. Node-RED displayed a generic overlap message. | confirmed |
| The dashboard can show the previous decision during an edit. | The local review recorded available for 60 minutes and again after the field changed to zero, before submitting. T4 separately produced invalid_time on submission. | confirmed |
| The low-code build and repair took 74 seconds less. | Recomputed 216 − (82 + 60) from the per-phase timers. The result applies to this assisted session. | confirmed |
| The low-code editor served /flows without authentication locally. | The loopback access check returned 200 and 26 flow nodes. The check did not establish Internet access or who can write in a deployed environment. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based 

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

For this classroom checker I recommend the code-based build. Both scored 8/8, and the low-code flow took 74 fewer seconds to implement and debug. The deciding difference is what a student sees while correcting a request. React clears the old decision immediately and names the conflicting interval in T2. The 58-test suite also gives the next maintainer a repeatable way to check a rule edit. Before a wider release, review the five flagged code dependencies, including two rated critical.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->

I created two versions of the room checker based on the same contract. In my first Node-RED export, the identifiers I used created a circular dependency, which prevented the dashboard from starting. Assigning a unique ID to each node solved the problem. T7 was the most helpful test for me because it examined the precise edge of a booking. Both implementations correctly indicated that 13:00–14:00 was available when B2 started at 14:00. I also examined what occurred after I changed a valid duration from 60 minutes to zero. React removed the previous decision right away. Node-RED continued to display “available” until I submitted again. That difference would be easy to overlook if you only checked the outcome after each submission.
