# YesterdayUser · GFG submission tracker

Solo challenge. Workshop attended 27 December 2026 at 8 PM IST. GFG gives one month from the workshop. Expected deadline 27 January 2027, cutoff time unconfirmed. Internal target 24 January.

[Official rules](https://www.geeksforgeeks.org/build-with-codex-access-code) · [Submission form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform)

## Entry summary
YesterdayUser tests what happens to existing users when a web app updates. It runs two static builds at one browser origin and compares saved records, old tabs and in-progress drafts. The report pairs screenshots with row-level differences and a local repair prompt. On two historical TodoMVC revisions, both same-version controls passed, but the upgrade left two tasks in storage and zero visible. An independent IT-Tools check preserved the selected language.

## Judge walkthrough

1. [Watch the 48-second video](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/demo.mp4) or [read the transcript](site/transcript.txt).
2. [Download the self-contained website](https://github.com/jeenlabs/YesterdayUser/releases/download/v1.0.0/YesterdayUser-site.zip). Extract the ZIP and open index.html. Select Explore the report to see the TodoMVC upgrade, then compare the same-version controls.
3. [Review the pinned versions and measured values](compatibility/README.md). Test data is synthetic. No external application source is bundled.

## Official deliverables
- [x] [Public repository](https://github.com/jeenlabs/YesterdayUser) with development history and [AGENTS.md](AGENTS.md).
- [x] [Codex Evidence Pack](evidence/README.md) with current model and effort metadata, limits on historical attribution and provisional intermediate lifecycle labels.
- [x] [Runnable v1.0.0 release](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0) with setup steps and [offline report](report.html). Open the included HTML to inspect the examples without installing Node.

## Final checks
- [ ] Compare the six working stage labels with any workshop or form instructions. Use the current [Evidence Pack](https://github.com/jeenlabs/YesterdayUser/blob/main/evidence/README.md) on main.
- [ ] Confirm participant eligibility and registration details privately. The [program FAQ](https://www.geeksforgeeks.org/build-with-codex) describes the audience as working software professionals with at least one year of full-time experience.
- [ ] Review signed-in form for additional fields and exact dates. Keep participant details outside Git.
- [x] Public history uses GitHub no-reply attribution. Clean public clone passed local automated tests. Hosted CI is inactive.
- [x] The four release assets matched their local originals. The released source and site ZIP passed fresh tests. Use the release URL for the runnable deliverable while GitHub Pages is unverified.
- [ ] Submit through the official form and save confirmation privately.

## Judging map
| Criterion | Points | Evidence and gaps |
|---|---:|---|
| Lifecycle |30| [Stage index](evidence/README.md), commits and runnable release. |
| Codex capability fit |25| Repository inspection, implementation, real browser tests and failure diagnosis. |
| Model and effort choices |20| [Session log](evidence/README.md) records the verified thread setting and why it was retained. Earlier per-turn settings are unknown. |
| Engineering |15| [CLI checks](test/cli.test.mjs), [dashboard checks](test/dashboard.mjs), [demo](report.html), [optional CI template](docs/browser-checks.yml.example). |
| Problem and originality |10| [Two independently maintained apps](compatibility/README.md), four controls, two upgrades. No external user study. |

The checklist and evidence format are project conventions. The public rules do not specify these filenames or require a video.
