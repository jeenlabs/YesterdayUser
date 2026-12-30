# Experiment 01 · Saved expenses

## Question
Can a passing fresh-install test miss a destructive change from an array to a versioned object?

## Design
Codex created a local fixture, a same-origin runner, four Playwright cases and the report. Each fresh install adds one item and checks persistence. Each upgrade starts with 100 button clicks in the original release. The runner reloads before switching builds to verify the starting values. Changing the served HTML at the same address preserves browser storage without copying application internals.

## Recorded evidence
Playwright ran in headless Edge. Both fresh installs kept their item. The deliberately faulty build wrote an empty list over the original array. The repaired build recognized the array and retained all 100 entries in order. A second reload confirmed both outcomes. See ../report.html for browser version and run time.

## Limits
This tests displayed IDs and amounts on a synthetic app. It does not establish compatibility with other applications, backend data or open tabs. The model and reasoning setting were not independently recorded. This is a first evidence entry, not a complete contest submission.
