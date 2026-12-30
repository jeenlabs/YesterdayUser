# Codex Evidence Pack · YesterdayUser

[Submission tracker](../SUBMISSION.md) · [Run instructions](../README.md)

## Problem and scope
A developer can check a fresh install yet miss failures for existing users. [Vite #11804](https://github.com/vitejs/vite/issues/11804) and [Angular #70103](https://github.com/angular/angular/issues/70103) document related deployment issues involving active sessions. Our current fixtures test a narrower question about localStorage after reload. They do not reproduce those framework bugs. Playwright provides the browser primitives. YesterdayUser packages a same-origin build swap and record comparison into one command.

## Lifecycle index
GFG names Understand and Automate publicly. The six intermediate headings below are working labels pending confirmation against workshop material.

| Stage | Evidence |
|---|---|
| Understand | Problem above and [experiment question](../docs/experiment-01.md). |
| Plan | Compare new and returning profiles, keep a faulty control and verify a repair after reload. |
| Implement | d8e339e expense demo, 177cb64 [static server](../src/static.mjs) and [CLI](../cli.mjs). |
| Test | [CLI cases](../test/cli.test.mjs) and [browser report](../report.html). |
| Debug | Root path failure and fix recorded below. |
| Review | Equal counts can conceal changed values. Added exact string checks. Independent review pending. |
| Release | Local runnable prototype only. Clean checkout verification and tagged release pending. |
| Automate | [GitHub Actions workflow](../.github/workflows/check.yml) configured. Hosted run pending. |

## Session record · 30 December 2026
Prompt summaries below are paraphrases. Codex runtime identifies GPT-6 for this session. Exact UI model setting and reasoning effort were not independently captured. No model switches or optimization claims are asserted. Check the original session before submission.

### d8e339e · First experiment
Request: create the project and test the upgrade idea. Codex wrote a synthetic ledger and ran a controlled browser experiment. Edge failed to start in the sandbox. Running in an approved temporary profile succeeded. Both fresh builds retained one item. The faulty migration lost all 100 rows and the repair kept every ID and amount. See [experiment notes](../docs/experiment-01.md).

### 177cb64 · Reusable CLI
Request: proceed to two builds and a custom journey. Codex generalized the runner and added a separate notes fixture. A deterministic browser comparison avoids asking a model to judge whether saved data matches.

Command: `npm test` on Windows with Node 24 and headless Edge. First run passed the missing-directory test but both real build tests failed during navigation. Stripping the leading slash produced an empty path for the root. The server now maps that path to index.html.

Rerun exit 0. Three CLI assertions passed. Missing input returned 2. The broken migration returned 1 and changed "Collect parcel" to "collect parcel" while counts remained 2/2/2. The repaired migration returned 0 with both rows unchanged. Four ledger outcomes matched expectations.

## Record for each upcoming milestone
Append date, task, sanitized prompt summary, actual model and effort setting if visible, reason for choice, Codex capability used, human decision, changed files, commit, command, measured result, failures, correction and remaining risks. Link sanitized artifacts. Keep unavailable information explicit.
