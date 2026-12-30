# YesterdayUser

[Offline website](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/YesterdayUser-site.zip) · [48-second MP4 demo](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/demo.mp4) · [Independent app results](compatibility/results.json)

Extract the website ZIP and open index.html to replay the historical TodoMVC upgrade. The MP4 and both interactive reports work offline.

Test what happens to people **already using your web app** when a deployment lands. YesterdayUser serves two static builds at one local address and checks what a real browser displays before the switch, during the upgrade and after a reload.

[Download v1.0.0](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0) · [Codex Evidence Pack](evidence/README.md) · [Submission checklist](SUBMISSION.md)

![Report showing an upgrade that erases 100 expenses](evidence/desktop.png)

## Try it in three minutes

Download the release and open `report.html` in a browser. The standalone report contains 30 viewport captures from 10 synthetic journeys. Four failures are deliberate. Choose **Failed**, select a journey and compare both checkpoints. Click any capture to enlarge it. Expand **Repair prompt** for a downloadable debugging brief. Export JSON saves all comparisons without the image data.

| Journey | Broken build | Repair verified |
| --- | --- | --- |
| Expenses | Both fresh installs work, yet the upgrade drops 100 entries | Convert the original array without losing IDs or amounts |
| Notes | Both notes change case with no count change | Keep exact text |
| Open tab | An existing page requests a retired preview module and receives HTTP 404 | Serve the old module alongside the new one |
| Unsaved draft | A draft survives the switch but vanishes on reload | Restore the synthetic draft from tab storage |

## Beyond the fixtures

Two historical TodoMVC versions each displayed two tasks when tested separately. After a switch between versions, both entries were still stored but neither rendered. In a separate run, IT-Tools preserved the selected language. All four same-version controls passed. See the [reproduction instructions and scope](compatibility/README.md) and [raw results](compatibility/results.json). These additional tests and the website live on main, outside the original v1.0.0 archive.

Run `node test/site.mjs` after browser installation to check the local website. Pass the live URL with a trailing slash as an argument to test the deployed site.

## Reproduce from source

Use Node.js 24, npm and Chromium. With Microsoft Edge installed you may skip the browser download. Run from the extracted project directory.

```sh
npm ci
npx playwright install chromium
npm test
```

The test suite includes negative controls. Success means the expected defects were detected and their repairs held. It refreshes report.html and writes dashboard previews to artifacts/. No AI subscription or API key is required. The first installation requires internet access.

## Check a release

```sh
node cli.mjs --before examples/editor/v1 --after examples/editor/broken --journey examples/editor/draft.mjs --report draft.html
npm run check:draft
npm run check:tab
npm run check:notes
```

The first command should exit 1 and show one empty field after reload. The three fixed controls should exit 0. JSON on stdout contains the first mismatch per stage, browser errors and a locally generated repair prompt for failures. Exit 2 means execution or input failed. Opt in to an HTML report with a fresh .html filename. Existing reports are protected. A journey that throws or times out does not produce a completed report.

### Write a journey

Use two trusted static folders with index.html at their roots. Copy [notes](examples/notes/journey.mjs) for stored values, [tab](examples/editor/tab.mjs) for lazy loading or [draft](examples/editor/draft.mjs) for unsaved forms.

1. Export async `prepare(page)` to create synthetic state. Check that setup succeeded.
2. Export async `observe(page, stage)` to wait for readiness and return stable ordered strings. The baseline array must have at least one item. Stage values are `baseline`, `upgraded` and `persisted`.
3. In standard mode the runner reloads before the baseline, switches builds and reloads twice. Export async `afterDeploy(page)` for active mode. This skips both the baseline reload and the immediate upgrade reload. Interact with the old document after the server switches. Optionally export `afterReload(page)` to exercise the new document after the final reload.

A mismatch, page exception or HTTP error for a script, stylesheet or document fails the check. Rows compare by position. Reordering may cause several differences. Screenshots provide evidence, not pixel assertions. Repair prompts use fixed instructions, counts and error categories. They never automatically change the application.

### Boundaries

Run only trusted code. Journey modules execute as Node programs. Use synthetic input and dedicated build directories. Pages can access the network. Review screenshots, observed strings and errors before sharing. Service workers are blocked and local assets use no-store. This tool does not simulate a CDN, backend migration, SPA fallback routing or every browser cache policy. The draft example uses a non-sensitive sample field only.

[Original experiment](docs/experiment-01.md) · [Optional CI template](docs/browser-checks.yml.example)

Automation runs locally through `npm test`. The hosted workflow is inactive. A maintainer with workflow permissions can review the template and install it as `.github/workflows/check.yml`.
