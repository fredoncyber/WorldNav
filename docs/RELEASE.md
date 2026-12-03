# WorldNav release gates — evaluation candidate

**Original audit:** 2026-11-29. **Release evidence updated:** 2026-12-02. **Verified application revision (PR #19 merge):** `6bb5db52f713549002d278cbc22b575b08351127`. This documentation update does not change application functionality, grant provider permissions or constitute approval for production release. Evidence on the application SHA must be distinguished from workflow results on any later documentation-only merge.

## Required approval gates

A checked item must be supported by final-release evidence from the actual deployed version; prior PR success does not substitute for that evidence.

- [x] Record passing quality, secret-scan, Lighthouse and Pages deployment workflows for **application revision `6bb5db52`** (run URLs below). **After this documentation-only PR merges**, verify required checks on the new `main` commit separately. A subsequent change to application code requires a fresh applicable evaluation.
- [ ] Confirm actual browser-served deployed revision and complete physical desktop/mobile installation, offline reload and upgrade from a prior service-worker version; GitHub Pages deployment and Chromium offline tests passed for application revision `6bb5db52`, but manual checks remain pending ([device/accessibility checklist](DEVICE_ACCESSIBILITY_CHECKLIST.md)).
- [ ] Record live geocoding, weather and routing provider connectivity, permitted usage, quotas, attribution, reliability plan and any commercial agreement in [PROVIDERS.md](PROVIDERS.md). PR #19 adds a compliance/reliability record and 429 diagnostics for geocoding and routing, but provider authorization and aggregate quota controls remain pending.
- [ ] Verify curated government resources and the no-visa-eligibility disclaimer; record link-check date.
- [ ] Complete keyboard, screen-reader, contrast and 200%/400% zoom accessibility checks on supported devices ([manual checklist](DEVICE_ACCESSIBILITY_CHECKLIST.md)); Lighthouse automated accessibility score 100/100 does not substitute for manual WCAG evaluation.
- [x] Review Lighthouse JSON/HTML artifact from [run 46320784046](https://github.com/fredoncyber/WorldNav/actions/runs/46320784046): **Performance 99, Accessibility 100, Best Practices 96, SEO 91** on locally served `http://127.0.0.1:8765/` (2026-11-29); these are **local simulated-mobile** scores, not deployed-device or WCAG validation. Report [artifact on workflow](https://github.com/fredoncyber/WorldNav/actions/runs/46320784046); review again after substantive changes.
- [ ] Independently verify previously exposed cloud credential revocation/rotation and review repository history exceptions. Do not reproduce secret values in reports.
- [x] Configure and verify `main` branch protection with a pull-request requirement, no bypasses, blocked force pushes/deletions and separate required GitHub Actions checks `quality`, `scan`, and `audit` (ruleset #28350644 verified 2026-11-29). Additional static-analysis coverage remains a future security review.
- [x] Commit dependency lockfile and exercise `npm ci` plus `npm audit --audit-level=high` in CI (verified on PR #16 head; reconfirm on final main).
- [ ] Record a deliberate software-licensing and distribution decision (currently **undecided/no express license granted**; [LICENSING.md](LICENSING.md)); resolve provenance and permissions for current and archived/distributed artwork, including the AI-generated logo and historical eagle image ([ASSET_RIGHTS.md](ASSET_RIGHTS.md)).
- [ ] Approve final privacy wording, release owner, rollback plan, user-facing claims and publication.
- [x] Obtain a new passing deployed acceptance run on the **current application revision**: [run 46786790265](https://github.com/fredoncyber/WorldNav/actions/runs/46786790265) completed **5/5 passed** on `6bb5db52`, matching the [successful Pages deployment](https://github.com/fredoncyber/WorldNav/actions/runs/46320783988). This validates automated scenarios only; rerun if the application revision changes.
- [ ] Prepare versioned changelog and release notes, then tag/publish `v1.0.0` only after approval.

Outstanding capabilities: live attraction listings, live congestion, automated visa eligibility and verified personalized immigration advice. Do not advertise these as available.

## Verified evidence so far (not final release approval)

| Evidence | Source | Assessment |
|---|---|---|
| PR #13 dependency reproducibility | [PR #13](https://github.com/fredoncyber/WorldNav/pull/13) | Merged, lockfile and reproducible npm install subsequently exercised in CI |
| PR #14 acceptance infrastructure | [PR #14](https://github.com/fredoncyber/WorldNav/pull/14) | Merged; live browser workflow exists |
| Prior acceptance pass, **before** redesign | [Run 46296458800](https://github.com/fredoncyber/WorldNav/actions/runs/46296458800) | 4/4 passed on main SHA `7aff3633191b661f620a18b8bacacac6486f4fdf`; not proof for revised application |
| PR #15 interface modernization | [PR #15](https://github.com/fredoncyber/WorldNav/pull/15) | Merged; validated by PR checks |
| Post-redesign live acceptance | [Run 46298251265](https://github.com/fredoncyber/WorldNav/actions/runs/46298251265) | 3/4 passed; weather provider returned HTTP 429, no passing final acceptance |
| PR #16 weather 429 handling | [PR #16](https://github.com/fredoncyber/WorldNav/pull/16) | Merged as `8269797`; [WorldNav CI passed](https://github.com/fredoncyber/WorldNav/actions/runs/46299296008), [secret scan passed](https://github.com/fredoncyber/WorldNav/actions/runs/46299296007), [Lighthouse workflow passed](https://github.com/fredoncyber/WorldNav/actions/runs/46299296096) on PR head `d7e74e3` |
| Historical secret exceptions | [Security policy](../SECURITY.md) and specific `.gitleaksignore` fingerprints | Two historical detections excepted; maintainer reported deletion of key, provider-side revocation not independently verified |
| Lighthouse values | [Latest PR report](https://github.com/fredoncyber/WorldNav/actions/runs/46299296096) | Report artifact exists; **scores not recorded or evaluated** |
| Current repository governance | [WorldNav branch ruleset](https://github.com/fredoncyber/WorldNav/settings/rules/28350644) | Since original audit, default branch protection was enabled: PR required, 0 approvals, `quality` / `scan` / `audit` required individually, force pushes/deletions restricted; strict up-to-date-check policy is off |
| Software and media licensing decision | [LICENSING.md](LICENSING.md) · [ASSET_RIGHTS.md](ASSET_RIGHTS.md) | Maintainer explicitly undecided; logo reported AI-generated, generation terms/rights unverified; eagle origin unknown. No express software or artwork license added |

## Current application revision: verified automated evidence (2026-12-02)

**Application SHA:** `6bb5db52f713549002d278cbc22b575b08351127` (merged PR #19).

| Evidence | Run | Result and scope |
|---|---|---|
| GitHub CI `quality` | [46320784121](https://github.com/fredoncyber/WorldNav/actions/runs/46320784121) | Passed: syntax, unit, `npm audit --audit-level=high`, Chromium browser tests (13 passed) |
| Secret scan `scan` | [46320784099](https://github.com/fredoncyber/WorldNav/actions/runs/46320784099) | Passed with two previously documented, narrowly scoped historical fingerprint exceptions; provider-side credential revocation is unverified |
| Lighthouse baseline `audit` | [46320784046](https://github.com/fredoncyber/WorldNav/actions/runs/46320784046) | Passed; downloaded report JSON independently reviewed: 99/100/96/91 categories on local server; not production speed measurement |
| GitHub Pages deployment | [46320783988](https://github.com/fredoncyber/WorldNav/actions/runs/46320783988) | Passed for same application SHA |
| Live deployed acceptance | [46786790265](https://github.com/fredoncyber/WorldNav/actions/runs/46786790265) | Passed **5 of 5** tests at 2026-12-02 01:23 UTC on matching workflow SHA; checks are browser-based, not physical-device validation |

**Remaining release blockers:** actual device installation/upgrade and accessibility testing; independently confirmed revocation of historical credential; provider permissions and cross-visitor quota suitability; source-code and artwork licensing/ownership decisions; government resource and privacy approval; final release sign-off. These are **not** cleared by the five-test pass.

## Final deployed acceptance record

| Check | Expected result | Owner to record evidence |
|---|---|---|
| Desktop/mobile fresh load | Current automated browser acceptance passed; physical-device compatibility remains outstanding | Automated pass; manual pending |
| City search | Real geocoding and explicit city selection | Automated pass on `6bb5db52` |
| Current/3/7-day forecast | Live model weather and both forecast lengths | Automated pass on `6bb5db52` |
| Driving estimate | Valid distance/time, *not live traffic* | Automated pass on `6bb5db52` |
| Visa checklist | Synthetic data and curated authority link; government source accuracy requires separate review | Automated pass; link audit pending |
| PWA installation/offline/upgrade | Chromium offline reload passed, but physical-device installation and `v13` to `v14` update require manual testing | Manual pending |
| Assistive technology/zoom | No blocking defect | Pending |
| Privacy/network | Only documented outbound requests; no travel-checklist submission | Pending |
| Provider/legal approval | Written service/license/attribution decisions | Pending |

**Rollback:** Revert the offending change through a pull request, bump the service-worker cache identifier, verify CI and deployed assets, then document the incident. Existing open tabs may continue running an older service worker until closed.

## Versioning and sign-off

`v14` in `service-worker.js` denotes the *cache generation*, not a WorldNav product release. Until all gates pass, `CHANGELOG.md` remains **Unreleased — evaluation candidate** and no `v1.0.0` Git tag or GitHub release is authorized by this audit. The maintainer's current license preference is **undecided**, so the software-license release gate remains open; do not infer that a license or branded-artwork permission has been granted. Record the final SHA, reviewer, date, license choice, confirmed image rights and release-owner approval here before publication.
