# YesterdayUser · GFG submission tracker

Solo challenge. Workshop attended 27 December 2026 at 8 PM IST. GFG gives one month from the workshop. Expected deadline 27 January 2027, cutoff time unconfirmed. Internal target 24 January.

[Official rules](https://www.geeksforgeeks.org/build-with-codex-access-code) · [Submission form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform)

## Entry summary
YesterdayUser tests how an application update affects a returning user. A developer supplies two static builds and a browser journey. The runner checks saved data at the same origin before and after the upgrade and again after a reload. The included examples demonstrate complete loss and subtler changes to saved text.

## Official deliverables
- Local verification on 30 December 2026 produced the [offline report](report.html), [desktop view](evidence/desktop.png) and [mobile view](evidence/mobile.png). These demonstrate the prototype. Publishing a runnable release remains pending.
- [ ] Public GitHub URL with full history. Local Git history and [AGENTS.md](AGENTS.md) exist. Public link pending.
- [ ] [Codex Evidence Pack](evidence/README.md). Verify workshop stage names, model and effort records before finalizing.
- [ ] Live URL or runnable release. Planned route is a tagged runnable source release with lockfile, setup steps, example journeys and expected output. URL pending.

## Final checks
- [ ] Review signed-in form for additional fields and exact dates. Keep participant details outside Git.
- [ ] Review public files and history for personal information. Verify clean installation and CI on the release commit.
- [ ] Test links while signed out, submit through the official form and save confirmation privately.

## Judging map
| Criterion | Points | Evidence and gaps |
|---|---:|---|
| Lifecycle |30| [Stage index](evidence/README.md) and commits. Release pending. |
| Codex capability fit |25| Repository inspection, implementation, real browser tests and failure diagnosis. |
| Model and effort choices |20| [Session log](evidence/README.md). Missing settings require verification. |
| Engineering |15| [CLI checks](test/cli.test.mjs), [dashboard checks](test/dashboard.mjs), [demo](report.html), [CI](.github/workflows/check.yml). Hosted CI unverified. |
| Problem and originality |10| Two-build workflow and independent problem reports. Additional user feedback pending. |

The checklist and evidence format are project conventions. The public rules do not specify these filenames or require a video.
