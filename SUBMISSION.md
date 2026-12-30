# YesterdayUser · GFG submission tracker

Solo challenge. Workshop attended 27 December 2026 at 8 PM IST. GFG gives one month from the workshop. Expected deadline 27 January 2027, cutoff time unconfirmed. Internal target 24 January.

[Official rules](https://www.geeksforgeeks.org/build-with-codex-access-code) · [Submission form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform)

## Entry summary
YesterdayUser tests how an application update affects a returning user. A developer supplies two static builds and a browser journey. The runner checks saved data at the same origin before and after the upgrade and again after a reload. The included examples demonstrate complete loss and subtler changes to saved text.

## Official deliverables
- [x] [Public repository](https://github.com/jeenlabs/YesterdayUser) with development history and [AGENTS.md](AGENTS.md).
- [x] [Codex Evidence Pack](evidence/README.md) with current model and effort metadata, limits on historical attribution and provisional intermediate lifecycle labels.
- [x] [Runnable v1.0.0 release](https://github.com/jeenlabs/YesterdayUser/releases/tag/v1.0.0) with setup steps and [offline report](report.html). Open the included HTML to inspect the examples without installing Node.

## Final checks
- [ ] Review signed-in form for additional fields and exact dates. Keep participant details outside Git.
- [x] Public history uses GitHub no-reply attribution. Clean public clone passed local automated tests. Hosted CI is inactive.
- [x] Repository, release and evidence URLs returned HTTP 200 while signed out. Both release downloads matched the originals.
- [ ] Submit through the official form and save confirmation privately.

## Judging map
| Criterion | Points | Evidence and gaps |
|---|---:|---|
| Lifecycle |30| [Stage index](evidence/README.md), commits and runnable release. |
| Codex capability fit |25| Repository inspection, implementation, real browser tests and failure diagnosis. |
| Model and effort choices |20| [Session log](evidence/README.md). Missing settings require verification. |
| Engineering |15| [CLI checks](test/cli.test.mjs), [dashboard checks](test/dashboard.mjs), [demo](report.html), [optional CI template](docs/browser-checks.yml.example). |
| Problem and originality |10| Two-build workflow and independent problem reports. Additional user feedback pending. |

The checklist and evidence format are project conventions. The public rules do not specify these filenames or require a video.
