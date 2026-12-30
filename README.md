# YesterdayUser

Can a release pass a fresh install and still erase a returning user's work? This Playwright experiment demonstrates exactly that with a synthetic expense ledger.

[Open the recorded results](report.html) · [Experiment notes](docs/experiment-01.md)

## Run locally

Use Node.js 22 or newer. From this directory run:

```sh
npm ci
npx playwright install chromium
npm test
```

The browser install is optional on a machine with Microsoft Edge. Each test uses a temporary browser context and a loopback server. No account or API key is required.

The demo expects the faulty upgrade to lose 100 rows. An exit code of zero means both the failure and repair were reproduced. Only a completed run refreshes report.html. A failed run leaves any prior report intact.

## Read the dashboard

Open [report.html](report.html) in a browser. All six synthetic journeys and 18 viewport captures are embedded. Filter by outcome, select a journey and compare baseline with either the upgrade or the reload. Click a screenshot to enlarge or save it. Export JSON includes every journey and all positional differences without image bytes.

The red expense and notes results are intentional controls. The runner compares strings in order. A single insertion can shift multiple positions. Screenshots help explain the results and are not pixel-diff assertions.

## Check two static builds

```sh
node cli.mjs --before examples/notes/v1 --after examples/notes/broken --journey examples/notes/journey.mjs
npm run check:notes
```

Append `--report notes.html` to the direct Node command to capture a standalone report, including on a detected regression. Choose a fresh filename each time. Existing files are protected. Screenshots are opt-in on the CLI. Use synthetic inputs and review visible content before sharing. Report generation requires a completed journey. Setup errors exit 2.

The first command exits 1. Two rows remain but their text changes. The second checks the fixed build and exits 0. Invalid input and execution failures exit 2. JSON counts show the baseline, upgrade and second reload. Differences show the first changed row per stage.

Supply two trusted static folders with index.html at their roots. Copy the [journey](examples/notes/journey.mjs). Export async prepare(page) to create synthetic data and observe(page) to wait for the UI and return an ordered array of stable strings. The baseline must be nonempty. The page reloads at the current URL, so finish preparation at a path served by both builds.

Journey files execute as local Node code. Use dedicated public build folders and trusted apps only. Apps can make network requests and reports can contain observed values. No backend simulation, service workers, SPA route fallback or live tab switching yet.

[GFG submission checklist](SUBMISSION.md) · [Codex Evidence Pack](evidence/README.md)
