# WorldNav release gates — evaluation candidate

**Audit date:** 2026-11-29. **Audited main commit:** `82697979cffdf735db2680b033e979520b857601` (PR #16 merge). **PR #17 has since merged** as `198463c6fe8afeb1742eb3eb23b135778622b876`. Subsequent decisions are recorded below; neither the merge nor this documentation update constitutes an approved release. This document is a release evidence register, not a declaration of production readiness.

## Required approval gates

A checked item must be supported by final-release evidence from the actual deployed version; prior PR success does not substitute for that evidence.

- [ ] Record passing quality, secret-scan, Lighthouse and any required security checks on the **final merge commit on main**, with run URLs and exact SHA.
- [ ] Confirm deployed Pages revision and test desktop/mobile browsers, installation, offline reload, and upgrade from a prior service-worker version.
- [ ] Record live geocoding, weather and routing provider connectivity, permitted usage, quotas, attribution, reliability plan and any commercial agreement in [PROVIDERS.md](PROVIDERS.md). PR #19 adds a compliance/reliability record and 429 diagnostics for geocoding and routing, but provider authorization and aggregate quota controls remain pending.
- [ ] Verify curated government resources and the no-visa-eligibility disclaimer; record link-check date.
- [ ] Complete keyboard, screen-reader, contrast and 200%/400% zoom accessibility checks on supported devices.
- [ ] Review Lighthouse JSON/HTML artifacts and record actual performance, accessibility, best-practices and SEO scores; a successful workflow only means Lighthouse executed.
- [ ] Independently verify previously exposed cloud credential revocation/rotation and review repository history exceptions. Do not reproduce secret values in reports.
- [x] Configure and verify `main` branch protection with a pull-request requirement, no bypasses, blocked force pushes/deletions and separate required GitHub Actions checks `quality`, `scan`, and `audit` (ruleset #28350644 verified 2026-11-29). Additional static-analysis coverage remains a future security review.
- [x] Commit dependency lockfile and exercise `npm ci` plus `npm audit --audit-level=high` in CI (verified on PR #16 head; reconfirm on final main).
- [ ] Record a deliberate software-licensing and distribution decision (currently **undecided/no express license granted**; [LICENSING.md](LICENSING.md)); resolve provenance and permissions for current and archived/distributed artwork, including the AI-generated logo and historical eagle image ([ASSET_RIGHTS.md](ASSET_RIGHTS.md)).
- [ ] Approve final privacy wording, release owner, rollback plan, user-facing claims and publication.
- [ ] Obtain a **new passing deployed acceptance run for the final revision** after provider rate limits permit testing; distinguish runner/shared-provider limits from software defects.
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

## Final deployed acceptance record

| Check | Expected result | Owner to record evidence |
|---|---|---|
| Desktop/mobile fresh load | Correct app and commit, accessible UI | Pending |
| City search | User explicitly chooses correct geographic match | Pending |
| Current/3/7-day forecast | Valid provider response, timestamp or explicit rate-limit failure | Pending |
| Driving estimate | Valid distance/time, *not live traffic* | Pending |
| Visa checklist | Local processing, no eligibility conclusion, verified government link | Pending |
| PWA installation/offline/upgrade | Supported-device installation and current cache version | Pending |
| Assistive technology/zoom | No blocking defect | Pending |
| Privacy/network | Only documented outbound requests; no travel-checklist submission | Pending |
| Provider/legal approval | Written service/license/attribution decisions | Pending |

**Rollback:** Revert the offending change through a pull request, bump the service-worker cache identifier, verify CI and deployed assets, then document the incident. Existing open tabs may continue running an older service worker until closed.

## Versioning and sign-off

`v13` in `service-worker.js` denotes the *cache generation*, not a WorldNav product release. Until all gates pass, `CHANGELOG.md` remains **Unreleased — evaluation candidate** and no `v1.0.0` Git tag or GitHub release is authorized by this audit. The maintainer's current license preference is **undecided**, so the software-license release gate remains open; do not infer that a license or branded-artwork permission has been granted. Record the final SHA, reviewer, date, license choice, confirmed image rights and release-owner approval here before publication.
