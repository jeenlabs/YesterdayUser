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

## Scope

The runner in src/upgrade.mjs swaps two single-page HTML strings at one browser origin. The scenario in demo.mjs defines actions and visible assertions. The fixture uses localStorage. The prototype cannot yet test arbitrary websites or multi-file builds.

## Next milestone

Accept two local static build directories and a user-defined Playwright journey. Add a second independent fixture. A real project check should exit nonzero on unexpected loss and report the first differing record. Keep the demonstration separate from that release check.
