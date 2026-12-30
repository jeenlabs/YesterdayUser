# Codex Evidence Pack · YesterdayUser

[Submission tracker](../SUBMISSION.md) · [Run instructions](../README.md)

## Problem and scope
A developer can check a fresh install yet miss failures for existing users. [Vite #11804](https://github.com/vitejs/vite/issues/11804) and [Angular #70103](https://github.com/angular/angular/issues/70103) document related deployment issues involving active sessions. Our synthetic examples exercise a missing script, unsaved drafts and saved records. They do not reproduce those exact framework issues. Independent app tests below measure a stored list and a language preference.

## Lifecycle index
GFG names Understand and Automate publicly. The six intermediate headings below are working labels pending confirmation against workshop material.

| Stage | Evidence |
|---|---|
| Understand | Problem above and [experiment question](../docs/experiment-01.md). |
| Plan | Compare new and returning profiles, keep a faulty control and verify a repair after reload. |
| Implement | 5e59789 expense demo, 285435f [static server](../src/static.mjs) and [CLI](../cli.mjs). |
| Test | [CLI cases](../test/cli.test.mjs) and [browser report](../report.html). |
| Debug | Root path failure and fix recorded below. |
| Review | Equal counts can conceal changed values. Added exact string checks. Independent review pending. |
| Release | [Runnable v1.0.0](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0), [website ZIP](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/YesterdayUser-site.zip) and [captioned demo](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/demo.mp4). |
| Automate | [npm test](../package.json) runs CLI checks, generates the report and tests the dashboard. [Field runner](../compatibility/run.mjs) checks six expected outcomes. [Site tests](../test/site.mjs) verify the replay, reports and video. [Hosted CI](../docs/browser-checks.yml.example) is an inactive example. |

## Submission audit · 30 December 2026

The participant requested a deployment check and a review against the [published challenge rules](https://www.geeksforgeeks.org/build-with-codex-access-code). Codex checked the public branch, release assets, stage evidence and deployment jobs. Thread metadata showed `gpt-6.3-astra` and `low` effort at the audit. The existing setting was retained because the release assertions, checksums and job states can be verified directly. The recorded setting does not establish the setting of earlier turns.

| Verification | Observed result |
|---|---|
| Public v1.0.0 assets | Anonymous downloads of the source ZIP, website ZIP, video and HTML report matched local SHA-256 values. |
| Released source | Clean Windows extraction followed by `npm ci --no-fund --no-audit` and `npm test` exited 0. Three CLI checks, ten expected journey outcomes including four negative controls and 30 captures passed verification in headless Edge. |
| Website archive | [Website test](../test/site.mjs) passed against the extracted download, including 48-second playback, seeking, and both interactive reports. |
| Independent applications | Reran `node compatibility/run.mjs` with the pinned builds. All six results matched the [published observations](../compatibility/results.json) exactly. The intentional fixture failures are separate from the observed historical TodoMVC incompatibility. |
| Hosting | The gh-pages tree matched the site directory. The first build was superseded by a [retry](https://github.com/jeenlabs/YesterdayUser/actions/runs/52801647667). Use the [runnable release](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0) until the public site passes its checks. |

Limits of the audit: no claim of historical model switching, external code review, all-browser compatibility or verified access to the signed-in form. The latest evidence is on main. The original release archive is a snapshot and predates the external-app checks.

## Session record · 30 December 2026
Prompt summaries below are paraphrases. Codex runtime identifies GPT-6 for this session. Exact UI model setting and reasoning effort were not independently captured. No model switches or optimization claims are asserted. Check the original session before submission.

### 5e59789 · First experiment
Request: create the project and test the upgrade idea. Codex wrote a synthetic ledger and ran a controlled browser experiment. Edge failed to start in the sandbox. Running in an approved temporary profile succeeded. Both fresh builds retained one item. The faulty migration lost all 100 rows and the repair kept every ID and amount. See [experiment notes](../docs/experiment-01.md).

### 285435f · Reusable CLI
Request: proceed to two builds and a custom journey. Codex generalized the runner and added a separate notes fixture. A deterministic browser comparison avoids asking a model to judge whether saved data matches.

Command: `npm test` on Windows with Node 24 and headless Edge. First run passed the missing-directory test but both real build tests failed during navigation. Stripping the leading slash produced an empty path for the root. The server now maps that path to index.html.

Rerun exit 0. Three CLI assertions passed. Missing input returned 2. The broken migration returned 1 and changed "Collect parcel" to "collect parcel" while counts remained 2/2/2. The repaired migration returned 0 with both rows unchanged. Four ledger outcomes matched expectations.

### 073f030 · Dashboard and regression evidence · 30 December 2026

Request summary: build the dashboard, regression reports and visual evidence and maintain GFG records. The user selected this milestone. Codex implemented and tested the report in this session. Model family GPT-6, exact UI variant and effort setting unavailable. No change of model recorded.

Design decision: use deterministic comparisons for release decisions and Playwright screenshots for human inspection. This keeps the HTML readable offline without sending data to another service. Custom screenshots require an explicit flag. Codex inspected the runner, edited the [capture logic](../src/upgrade.mjs), [analysis](../src/report.mjs) and [dashboard](../report.template.html), ran browser checks and inspected the desktop output.

**Local verification** — `npm test` exited 0 on Windows with Edge. Three CLI checks passed. Six journeys produced four passes and two intentional failures. The faulty ledger dropped 100 rows and the broken notes build lowercased both values while preserving the count. Both defects persisted after reload. The repaired builds preserved their baseline values.

[Dashboard checks](../test/dashboard.mjs) decoded all 18 captures, verified filters, the reload diff, PNG and JSON downloads and horizontal fit at 375 pixels. [Interactive report](../report.html) · [Desktop preview](desktop.png) · [Mobile preview](mobile.png)

Separate reproduction with a fresh output filename:

```sh
node cli.mjs --before examples/notes/v1 --after examples/notes/broken --journey examples/notes/journey.mjs --report notes.html
```

Expected and observed exit 1 with counts 2/2/2. The first value changed from “Collect parcel” to “collect parcel”. No page errors. The generated report existed on disk.

Limitations: screenshots cover the viewport. Positions are compared without matching record identity across reordering. Browser validation was local and used synthetic examples. The mobile preview is a resized desktop browser. Hosted CI and a public release are still pending.

### b0dd610 · Live deployment and draft tests · 30 December 2026

The participant requested open-tab deployment tests, unsaved-form checks, automatic repair prompts and a completed release. Codex thread metadata checked during release preparation reported model `gpt-6.3-astra` and effort `low`. This is a current setting, not a per-turn history. The existing setting was retained. Browser assertions, a clean installation and an explicit negative control for each regression provide repeatable verification. The local prompt template avoids model calls, cost and sending form values off-device.

**Plan and implementation.** The old runner always reloaded before observing the baseline, which would destroy in-memory edits. The [runner](../src/upgrade.mjs) now lets a journey act between the server switch and the reload. The [preview journey](../examples/editor/tab.mjs) confirms the original module in a separate tab so the main document makes its first import after deployment. The baseline image shows the untouched editor. The baseline value comes from the probe. The [draft journey](../examples/editor/draft.mjs) checks a synthetic textarea through an update notification and reload.

**Test and debug.** Local Windows Edge, Node 24, `npm test` exited 0. Ten journeys returned six passes and four intended failures. The old tab received HTTP 404 for preview-v1.js and recovered on reload. Keeping the old asset fixed the live interaction. The broken draft build kept one field at all three stages but its value became empty after reload. Restoring session storage kept the exact text. All repaired controls passed.

**Review and automation.** [Dashboard tests](../test/dashboard.mjs) check all 30 captures, per-stage filters, exports, narrow-screen overflow and absence of sample draft text in the repair download. [Prompt generation](../src/report.mjs) uses counts and categories. No external AI request is made. The first dashboard milestone above describes the earlier six-journey version. Current images are from the ten-journey suite.

[Missing asset](tab.png) · [Draft loss](draft.png) · [Interactive report](../report.html) · [Release](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0)

**Publication.** The participant approved the public repository and release. The public history uses a GitHub no-reply identity. Dates and messages were preserved. The workflow moved to an inactive example because the GitHub token lacks workflow permission. This index references the public commit IDs.

### Release validation · 30 December 2026

A new clone of [public code a632243](https://github.com/jeenlabs/YesterdayUser/tree/a632243) installed with `npm ci --no-audit --no-fund` and passed `npm test` in headless Edge. The three CLI tests passed. All ten expected journey outcomes and the dashboard checks passed. Only documentation changed between this check and the release tag. Hosted CI is inactive. The public challenge page does not enumerate the middle six stage names.

**Post-release check.** The [v1.0.0 tag](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0) points to 185c39f. Anonymous requests returned HTTP 200 for the repository, release and evidence. The downloaded ZIP and standalone HTML matched their local originals by SHA-256. No contest entry was sent.

### Field tests and product site · 30 December 2026

The participant requested a website, demo video, independent compatibility tests and continuing evidence updates. Thread metadata at this milestone showed `gpt-6.3-astra` and `low` effort. The setting was retained for implementation. Repeated controls, direct inspection of storage shape and programmatic checks of observed values tested the conclusions independently of generated explanations.

**c597fd0 · Compatibility.** Codex selected two pinned pairs, created journeys, staged public builds outside Git and ran `node compatibility/run.mjs <apps-directory>`. Six isolated sessions produced five passes and one regression. The same-version controls passed on both sides of each upgrade. The initial IT-Tools locator timed out. Inspecting the rendered selector identified .c-select-input, after which the saved French selection persisted. With TodoMVC, the page error initially suggested missing tasks. Adding a count of entries in storage showed that the data still existed. Both tasks stopped rendering as the expected storage format changed. This conclusion applies to the tested revisions and browser only.

[Sources and setup](../compatibility/README.md) · [Measurements](../compatibility/results.json) · [Report with 18 captures](../site/compatibility.html)

**a9ca944 · Presentation.** Codex built a static site with an illustrative replay of the recorded values, links to the full Playwright reports and a 48-second silent video. The video uses dashboard interactions with timed captions, a pointer overlay and a presentation layout. The opening overlay initially blocked a click. After removing its pointer handling we checked the encoded scenes and tested playback, seeking, filters and narrow screens. [Transcript](../site/transcript.txt) · [Website checks](../test/site.mjs)

**Release checks.** A fresh public clone at a9ca944 passed npm ci and npm test. The [desktop](site-1400.png) and [mobile](site-390.png) previews show the recorded replay. The website test checked widths of 1400, 390 and 320 pixels, a 48-second playback duration, seeking and both reports. A navigation assertion originally matched two links, so the test now selects links by accessible name. The revised test passed locally.

The original v1.0.0 source archive remains intact. Separate website and video assets were downloaded anonymously, verified against their SHA-256 digests and tested from the extracted directory. The [GitHub Pages job](https://github.com/jeenlabs/YesterdayUser/actions/runs/52799850160) was queued and its URL returned 404 during verification. Use the public ZIP and MP4 for review. An owner-only preview deployed successfully. No GFG form submission or external user study is claimed.

## Record for each upcoming milestone
Append date, task, sanitized prompt summary, actual model and effort setting if visible, reason for choice, Codex capability used, human decision, changed files, commit, command, measured result, failures, correction and remaining risks. Link sanitized artifacts. Keep unavailable information explicit.
