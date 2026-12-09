# SIS #06 — Report

**Name:** Yernur
**Group:** Monday: 16:00 - 19:00
**Date:** 09.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Paperbench — estimates paper packs for a fictional print studio. |
| The feature (one line) | Calculate full packs to open and leftover sheets for one print run. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, native HTML and CSS. No runtime packages. |
| Low-code platform and plan | Node-RED + FlowFuse Dashboard, free self-hosted editions. |
| Assistant (tool) | OpenAI Codex |
| Exact model (with its version, or `not displayed`) | GPT-6 (exact variant not displayed) |
| Environment (OS, browser, editor, runtime versions) | Linux x86_64, Chromium 158.0.8127.0, Codex workspace, Node.js v24.22.3, Python 3.12.16. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

The work order gives the total number of sheets needed, while the supply shelf is labelled in sealed packs. A volunteer preparing 61 sheets could easily open two packs of the wrong stock or forget that a partial pack still has to be opened. Paperbench answers one question before anybody touches the shelf: how many whole packs of the requested stock cover this run, and how many sheets will be left over?

The volunteer enters a stock code and the number of sheets. Both versions use the same small catalogue. MIST comes in packs of 25, OCHRE in packs of 40, and SLATE is temporarily on hold. A successful estimate identifies the chosen stock and gives two whole numbers. If a request cannot be estimated, the volunteer gets a reason and can correct the entry. Repeating an estimate must produce the same result. The exercise covers a single print run of up to 500 sheets. It excludes stock reservations, customer records, pricing, delivery, and changes to the catalogue. 

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | For released stock, return the minimum whole pack count and leftover sheets. | normal | Check 61 MIST and an exact OCHRE pack multiple. |
| AC2 | Accept both endpoints of 1–500 sheets. | normal | Request 1 and 500. |
| AC3 | Reject a missing quantity, non-digits, zero or more than 500 with invalid_quantity before checking stock. | invalid input | Try 501, a fraction, and an empty quantity with an unknown stock. |
| AC4 | Reject an unknown stock with unknown_stock. Trim whitespace and ignore case on a known stock. | invalid input | Try GLASS, then repeat the request with a spaced lowercase stock. |
| AC5 | A held stock returns stock_held and a reason. Suggest MIST. Use it only after the operator enters MIST and submits again. | failure | Submit SLATE, inspect the MIST suggestion and absent estimate, then explicitly enter MIST and submit. |
| AC6 | Repeated requests do not consume stock or append estimates. Display a single current result. | normal | Submit the same request twice and count the results. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | stock: text, trimmed and uppercased. sheets: text, trim outer whitespace, accept only ASCII digits whose value is 1–500. Leading zeroes are allowed. |
| Outputs | One result with status, packs, leftover and message. Successful status is ready. Error statuses are invalid_quantity, unknown_stock and stock_held. Both numeric fields are absent on errors. |
| Rules | Check quantity first, then known stock, then hold status. For released stock, packs = ceil(sheets / packSize) and leftover = packs × packSize − sheets. The fixed catalogue is read-only. |
| Error feedback | Identify the reason and a correction. A held stock cannot produce an estimate. For SLATE, suggest MIST. Changing the stock to MIST and submitting again is the confirmation. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | MIST, 61 | ready, 3 packs, 14 leftover |
| 2 | OCHRE, 80 | ready, 2 packs, 0 leftover |
| 3 | SLATE, 25 | stock_held, no numeric output, suggest MIST and wait for confirmation |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validation.mjs — validateRequest | Checks ASCII digits and bounds, then resolves stock and hold status. |
| Core logic | code/estimate.mjs — estimate | Computes ceiling division and counts the unused sheets in the final pack. |
| User-facing output | code/display.mjs — renderEstimate | Renders a single result and replaces it on every submission. The fixed version clears it when inputs change. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node --test estimate.test.mjs
python3 -m http.server 8016 --bind 127.0.0.1
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Implement the frozen Paperbench contract in code/, separate validation, logic and output, add tests, run them and report limitations. | The two builds had to honor the same expected results. |
| 2 | decision | The student chose to suggest a released substitute and require confirmation. T11 was added before either implementation. | The operator keeps control over changing the material for a print run. |
| 3 | edit | Clear the old ticket when an input changes and enable submit only after the module initializes. | Independent browser checks reproduced stale figures and an unintended GET. See §6. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Node-RED 5.0.10 with FlowFuse Dashboard 1.39.0. |
| Plan (`free` and its name) | Free self-hosted open-source editions. No account or paid services used. |
| Built-in AI used? (`no` / `yes`: what it generated) | no. Codex prepared the flow export externally. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | flows.json, settings.cjs, package.json, package-lock.json and README.md. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | The Dashboard form collects raw strings for stock and sheets and runs only on submit. |
| Rules | Three Switch nodes test quantity validity, catalogue membership and hold status. A true or false wire determines the next Change node. |
| Outputs | Four text widgets show status, pack count, leftover sheets and an explanatory message. A dash denotes an absent numeric value. |
| Sample data | The tab’s STOCKS property contains three fictional records. MIST has 25 sheets per pack and OCHRE 40. SLATE is held and identifies MIST as its substitute. |
| Expressions | Change nodes normalize whitespace and case, accept ASCII digits, cap at 500 and compute $ceil(quantity / stock.size). Leftover equals packs × size − quantity. The literal expressions are in flows.json. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The form submits a whole request. The result can remain visible as the operator types. | The result group is labelled Last submitted estimate. Submitting again replaces its four values. |
| The visual editor is a separate administrative interface. | Default settings disable it. Start local editor mode explicitly to change the flow and stop it when finished. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | stock = `MIST`, sheets = `61` | ready, 3 pack(s), 14 leftover | ready, 3 pack(s), 14 leftover. MIST · 61 sheets requested · 25 sheets per pack. | PASS | ready, 3 pack(s), 14 leftover. MIST: 61 sheets from 25-sheet packs. | PASS |
| T2 | normal | stock = `OCHRE`, sheets = `80` | ready, 2 pack(s), 0 leftover | ready, 2 pack(s), 0 leftover. OCHRE · 80 sheets requested · 40 sheets per pack. | PASS | ready, 2 pack(s), 0 leftover. OCHRE: 80 sheets from 40-sheet packs. | PASS |
| T3 | boundary | stock = `MIST`, sheets = `1` | ready, 1 pack(s), 24 leftover | ready, 1 pack(s), 24 leftover. MIST · 1 sheet requested · 25 sheets per pack. | PASS | ready, 1 pack(s), 24 leftover. MIST: 1 sheets from 25-sheet packs. | PASS |
| T4 | boundary | stock = `OCHRE`, sheets = `500` | ready, 13 pack(s), 20 leftover | ready, 13 pack(s), 20 leftover. OCHRE · 500 sheets requested · 40 sheets per pack. | PASS | ready, 13 pack(s), 20 leftover. OCHRE: 500 sheets from 40-sheet packs. | PASS |
| T5 | invalid | stock = `MIST`, sheets = `501` | invalid_quantity, clear reason, no numeric estimate | invalid_quantity, no numeric estimate. Enter a whole number of sheets from 1 to 500, using digits 0–9. | PASS | invalid_quantity, no numeric estimate. Enter a whole number of sheets from 1 to 500. | PASS |
| T6 | invalid | stock = `MIST`, sheets = `2.5` | invalid_quantity, clear reason, no numeric estimate | invalid_quantity, no numeric estimate. Enter a whole number of sheets from 1 to 500, using digits 0–9. | PASS | invalid_quantity, no numeric estimate. Enter a whole number of sheets from 1 to 500. | PASS |
| T7 | repeated | Twice: stock = ` mist `, sheets = `0025` | ready, 1 pack(s), 0 leftover; same result twice, one result visible | ready, 1 pack(s), 0 leftover. MIST · 25 sheets requested · 25 sheets per pack. Identical on both submits; one result visible. | PASS | ready, 1 pack(s), 0 leftover. MIST: 25 sheets from 25-sheet packs. Identical on both submits; one result visible. | PASS |
| T8 | error | stock = `SLATE`, sheets = `25` | stock_held, suggest MIST, no numeric estimate | stock_held, no numeric estimate. SLATE is on hold. To use MIST instead, enter MIST and submit again. | PASS | stock_held, no numeric estimate. SLATE is on hold. Suggested substitute: MIST. Enter MIST and submit to confirm. | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I just provided to him the detailed text with what he need to do, and added the keys like: read only review, do not modify files. Also I just analyzed and did code review. 

What you sent, exactly:

```text
Review the original Paperbench code against its frozen print-pack contract. This is a read-only review. Do not modify files, run commands, you can use any tools. Assess correctness, security, maintainability, testing and failure handling. Give at least five numbered, checkable findings; distinguish observed facts from hypotheses.
```

The answer, pasted unedited:

```text
1. **Quantity and error precedence.** Validation checks quantity before looking up stock, then rejects unknown stock before checking holds. The ASCII digit check and bounds enforce 1–500 after trimming. If the contract applies to the raw text, `" 25 "` is an observable exception.

2. **Held stock.** Submitting SLATE suggests MIST and leaves the stock field unchanged. Entering MIST and resubmitting confirms the choice. The suggested code exists only in the error message. The catalogue defines MIST but records no substitute for SLATE, so a future rename could leave the suggestion stale.

3. **Editing after submission.** Changing either field leaves the previous result visible until the next submit. A user could read it as an estimate for the edited values. Resubmission replaces the previous result, and the frozen catalogue entries remain unchanged.

4. **JavaScript unavailable.** The catalogue body and result stay empty. The submit button remains active and defaults to a GET to the current page, putting both field values in the URL without producing an estimate. The page gives no explanation.

5. **Test coverage.** The 14 pure-function tests cover every released stock and valid quantity. They never import the display module, so they cannot catch broken submit handling, input mutation, duplicate results, or stale output after edits.

6. **Rendering and dependencies.** The display inserts text through `textContent`, preventing it from being interpreted as HTML. The estimator runs locally without external services.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Trimming surrounding spaces might violate the quantity rule. | correctness | Compared §2.3 with validation.mjs and the unit case for surrounding whitespace. | unsupported | The frozen contract explicitly trims outer whitespace. The result for “ 00080 ” matches 80. |
| 2 | The code-side substitute is written directly in the hold message. | maintainability | Read the SLATE record and the stock.held branch. | confirmed | code/catalogue.mjs has no alternative field. code/validation.mjs spells out both stock codes. A future catalogue change would require another edit. |
| 3 | An edited request can display the previous pack count. | correctness | Submitted MIST / 61, then entered zero without submitting again. | confirmed | code/display.mjs originally listened only for submit. The browser still showed 3 packs and 14 leftover after the edit. |
| 4 | Without the JS handler, submitting exposes the form values in the page URL. | failure handling | Disabled JavaScript in a fresh browser page, entered MIST / 61 and clicked Estimate packs. | confirmed | code/index.html originally enabled the button. The URL ended in ?stock=MIST&sheets=61. The notice did exist; see finding 7. |
| 5 | The original automated suite does not exercise the form. | testing | Read imports and assertions in the original unit suite, then ran it. | confirmed | code/estimate.test.mjs ran 14 pure-function tests, all green when the UI still had findings 3 and 4. Focused browser regressions now accompany the unit tests. |
| 6 | Text rendering and local calculation keep submitted strings out of HTML parsing. | security | Inspected DOM writes and HTTP origins; submitted inert markup as a stock. | confirmed | code/display.mjs uses textContent. The browser showed unknown_stock, an ordinary message and only a loopback HTTP origin. |
| 7 | The original page provides no explanation when scripting is disabled. | failure handling | Read the actual HTML instead of relying on the supplied snapshot. | unsupported | code/index.html already included a noscript instruction, and its initial result also contained text. The reviewer corrected the claim. |

### 6.3 The first fix

**Finding:** #3
 
**What I changed, and why:** Clear the previous status and pack counts when either input changes. The result uses a status region. A prompt to submit again prevents an operator from using a total calculated for different inputs.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/display.mjs b/sis-06/code/display.mjs
index 2bd0586..b289864 100644
--- a/sis-06/code/display.mjs
+++ b/sis-06/code/display.mjs
@@ -39,6 +39,11 @@ function renderEstimate(outcome) {
 }
 
 renderCatalogue();
+form.addEventListener('input', () => {
+  if (result.querySelector('#status')) {
+    result.replaceChildren(element('p', 'Inputs changed. Submit to update the estimate.', 'message'));
+  }
+});
 form.addEventListener('submit', (event) => {
   event.preventDefault();
   renderEstimate(estimate(form.elements.stock.value, form.elements.sheets.value));
diff --git a/sis-06/code/index.html b/sis-06/code/index.html
index 0189d0e..bebdb83 100644
--- a/sis-06/code/index.html
+++ b/sis-06/code/index.html
@@ -39,7 +39,7 @@
       </section>
       <section class="ticket" aria-labelledby="estimate-title">
         <h2 id="estimate-title">Pack estimate</h2>
-        <div id="result" aria-live="polite" aria-atomic="true">
+        <div id="result" role="status" aria-atomic="true">
           <p id="message">Enter your stock code and sheet count to see the estimate.</p>
         </div>
       </section>
```

The re-test (the real output, or the T-cases run again and their results):

```text
initial status=ready packs=3
after editing sheets to 0: Inputs changed. Submit to update the estimate.
stale pack count: false
scripting disabled: ?stock=MIST&sheets=61; status noscript present
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** Disable submit in the initial markup and display a startup message. Enable the control only after the listener is attached, so a script failure cannot submit the request fields to the server.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/display.mjs b/sis-06/code/display.mjs
index b289864..75996d3 100644
--- a/sis-06/code/display.mjs
+++ b/sis-06/code/display.mjs
@@ -48,3 +48,6 @@ form.addEventListener('submit', (event) => {
   event.preventDefault();
   renderEstimate(estimate(form.elements.stock.value, form.elements.sheets.value));
 });
+
+form.querySelector('#estimate').disabled = false;
+result.replaceChildren(element('p', 'Enter your stock code and sheet count to see the estimate.', 'message'));
diff --git a/sis-06/code/index.html b/sis-06/code/index.html
index bebdb83..51cdacd 100644
--- a/sis-06/code/index.html
+++ b/sis-06/code/index.html
@@ -34,13 +34,13 @@
               <small id="sheets-hint">1–500 sheets per run.</small>
             </div>
           </div>
-          <button type="submit" id="estimate">Estimate packs <span aria-hidden="true">→</span></button>
+          <button type="submit" id="estimate" disabled>Estimate packs <span aria-hidden="true">→</span></button>
         </form>
       </section>
       <section class="ticket" aria-labelledby="estimate-title">
         <h2 id="estimate-title">Pack estimate</h2>
         <div id="result" role="status" aria-atomic="true">
-          <p id="message">Enter your stock code and sheet count to see the estimate.</p>
+          <p id="message">The estimator is not active yet. This page requires JavaScript.</p>
         </div>
       </section>
     </div>
```

The re-test (the real output, or the T-cases run again and their results):

```text
initial status=ready packs=3
after editing sheets to 0: Inputs changed. Submit to update the estimate.
stale pack count: false
scripting disabled: (no query); status noscript present
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The submitted stock and quantity, the estimate, the fixed catalogue and the integrity of the low-code flow. |
| Trust boundaries | Operator input crosses into a browser module or a local Node-RED flow. In edit mode a local user can change rules for future requests. |
| Attack surfaces | Two text fields and one submit button, the local web listener and an optional low-code editor. |
| Likely misuse | Someone could paste malformed quantities, use a stale estimate or change the hold logic on a shared workstation. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Reviewed the validation order and submitted a negative quantity, 4,096 digits, zero and blank stock. | ok | The invalid quantities showed invalid_quantity and the blank stock showed unknown_stock in both browsers. Numeric estimates were absent. |
| Injection or XSS | Inspected code DOM sinks and flow output expressions. Submitted the inert literal <b>print</b> as stock. | ok | Both returned unknown_stock with a fixed message. The app source uses textContent and the flow renders approved catalogue data. |
| Permissions | Inspected settings.cjs and tested local default paths for the low-code admin interface. | issue | GET /editor and /flows returned 404 by default. A separate opt-in local editor opened without a login. The operator must limit access to that mode. |
| Public sharing | Checked both launch settings and the origins observed by the browser. | ok | The lab servers bound to 127.0.0.1. No public sharing service or non-loopback HTTP request was observed in these runs. |
| Secrets | Reviewed configuration and the export for credentials, plus the visible screenshots. | ok | The export had zero credential fields. Only stock codes and counts appear in the app evidence. No runtime key directory or environment file is included. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Look for risky patterns in source before running it. | Read DOM writes and imports and searched for innerHTML, eval, new Function, fetch and related patterns. Inspected flow node types. | No matches in app source; no custom JS Function nodes in the flow. Counts and imports are saved in static-inspection.txt. |
| DAST | Submit input through the running app and observe the output. | Used local browser forms for inert markup, 4,096 digits and negative values. Also ran the original page with scripting disabled. | Both apps rejected the invalid inputs. The original native form placed its values in the URL. After fix 4 neither click nor Enter did so. |
| SCA | Check the dependency inventory against known package advisories. | The static app imports only local modules. Ran npm audit --json on the Node-RED production package lock. | No third-party app runtime package. The low-code audit counted 26 flagged packages: 18 moderate and 8 high. Runtime reachability was not tested. See lowcode-npm-audit.json. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The implementation assistant read the frozen contract, wrote the code directory and ran unit tests. The reviewer received source as text and had instructions to avoid tools. Browser inputs reach a deterministic function or a Node-RED flow. Neither sends text to a model. A future AI review could be given misleading instructions inside a comment or pasted log, so the operator should keep the review read-only and check its claims against the source.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | 1 |
| Implementation | 2 | 1 |
| Debugging | 1 | 0 |
| Testing | 0 | 1 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 11/11 | 11/11 | The §5 browser records include a two-submit test for the substitute. |
| Customization | Store pack size in a JS record. Edit validation.mjs to change the currently suggested stock. | Change the tab catalogue or edit an individual Switch or Change node. | T8 and T11 show what the operator sees when the substitute is suggested and then confirmed. |
| Maintainability | Named modules and 14 unit tests. A focused browser script checks the two UI fixes. | Three ordered Switch nodes are visible in the editor. Wires and JSONata are versioned in flows.json. | See lowcode-flow.png, tests/review-ui.cjs and the corresponding exports. |
| Security controls | Runtime is a static page with local modules. | Loopback binding, disabled default editor and an opt-in editor for local maintenance. | Both rejected malformed input. The low-code runtime has package findings in §7.3. |
| Portability / versioning | Static source and standard Node tests. Python is one way to serve the page. | Reinstall matching Node-RED and Dashboard versions from the lockfile, then open the JSON flow. | Both ran on Linux with Node 24.22.3. Other systems were not tested. |
| Cost | Local run used no paid service or API. | Free self-hosted editions were installed locally. | Only the measured phase times and absence of subscription charges are known. Long-term hosting and maintenance costs were not measured. |

### 8.3 My selection

**Selected:** low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

 Both builds passed 11/11, so the choice turns on who maintains the stock catalogue. In the flow, a maintainer can inspect SLATE’s substitute, trace the hold branch and rerun T8 and T11 after an edit. That convenience carries responsibility for maintaining the Node-RED runtime and restricting editor access.
---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | The original code displayed stale estimates after edits and performed a native GET when JavaScript was off. The hard-coded substitute and original UI test gap were also confirmed. |
| Fixes | The code now clears outdated figures and enables submission only after initialization. The two browser regressions and all shared cases passed afterward. |
| Remaining limitations | The catalogue is fixed, estimates cover one print run, and Node-RED shows the last submitted result until resubmission. Shared-host behavior was not tested. |
| Residual security risks | The local opt-in editor lacks authentication. The Node-RED dependency audit returned unresolved findings; their reachability in this flow is unknown. |

### 9.2 Release decision

**Decision:** Ready with conditions 

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

T8 showed that SLATE produces no estimate, and T11 produced one only after MIST was submitted. Keep the listener on loopback, open the editor only for maintenance, and assess the outstanding package advisories before considering any shared deployment.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI was most useful in identifying what was going on between form submissions, even though all 14 unit tests were successful, as they only covered individual calculation and verification functions. After following the user interface process, I found that when I entered MIST and 61 sheets, three packages with the remaining 14 sheets were displayed, and when I changed 61 to 0, an outdated score was displayed on the screen, which led me to add a listener that clears previous results when editing any of the input fields.

However, the AI's summary of HTML was incorrect: it claimed that users did not receive any instructions when JavaScript was disabled, while a direct review of the file showed that the <noscript> notification had already been implemented. Testing in the browser revealed an actual error: when clicking the "Submit" button, the stock and quantity values were added directly to the URL query string.

Finally, I checked the AI T11 replacement logic myself in both versions. When SLATE was suspended, the system correctly offered MIST without automatic recalculation, generating a new estimate only after I manually entered MIST and sent it again, confirming that the operator retains control over the replacement of materials.

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | OpenAi Codex 09.12.2026 |
| Exact model | Gpt-6 sol|
| Prompt (summary) | Build the Paperbench contract, separate validation, calculation and display, add tests and run them. |
| Output I used | The browser page, three logic/data modules, display code, CSS, unit tests and README. |
| Problems I found in it | The code kept estimates visible after edits; with scripts disabled, native submission put fields into the URL. |
| Changes I made | Added input invalidation, guarded initialization and two browser regressions. |
| Verification sources | Original and final browser results, unit output and the two fixes in §6. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | OpenAi Codex 09.12.2026 |
| Exact model | Gpt-6 sol|
| Prompt (summary) | Inspect five areas, propose checkable findings, and use no tools or file edits. Full exchanges in §6.1. |
| Output I used | Used the stale-output and JS-disabled findings as hypotheses for local browser checks. |
| Problems I found in it | The summary supplied to the reviewer incorrectly said there was no noscript element. The initial reply repeated the mistake. |
| Changes I made | Corrected the input, checked the real markup, kept the corrected response, and split the warning-text claim from the observed GET. |
| Verification sources | Read code/index.html, validation.mjs and display.mjs; ran before/after browser checks and compared clean Git status outputs. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
