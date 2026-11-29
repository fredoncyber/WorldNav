# Release gate — evaluation candidate

Do not label the application production-ready until the following gates are satisfied.

- [ ] All CI checks pass on the final commit and main.
- [ ] Test deployed GitHub Pages site on desktop and mobile, including installation, offline reload and upgrade from previous worker.
- [ ] Verify real provider connectivity, error handling, quotas, licensing and attribution.
- [ ] Verify government links; keep explicit no-eligibility-decision notice.
- [ ] Run accessibility review (keyboard, screen reader, contrast, zoom).
- [ ] Record Lighthouse performance and accessibility results.
- [ ] Review repository history for secrets and rotate exposed credentials.
- [ ] Enable appropriate secret scanning, static analysis and required checks.
- [ ] Generate and commit npm lockfile; review dependencies and use npm ci.
- [ ] Confirm software license and image rights with maintainer.
- [ ] Confirm privacy disclosures and release owner approval.

Outstanding features: live attraction listings, live congestion, automated visa eligibility. Do not advertise these as available.

Rollback: revert the offending merge via PR, increment the service worker cache version, verify CI and deployed assets, and document the incident.

## Evidence register (2026-11-28)

PR 11 merge: c3d768d91e48b50a945e18a7efb2d970f70537f2. Prior PR checks passed: [quality](https://github.com/fredoncyber/WorldNav/actions/runs/46229080308), [secret scan](https://github.com/fredoncyber/WorldNav/actions/runs/46229080269), [Lighthouse](https://github.com/fredoncyber/WorldNav/actions/runs/46229080291). These are not final-release checks. Lighthouse scores require artifact review. Two exact historical fingerprints are excepted based on maintainer-reported key deletion; cloud revocation is not independently verified. No general secret exemption.

## Release acceptance procedure

1. Run all checks on the final commit and main; record run URLs and commit SHA.
2. Run the manual deployment checklist below on the published site, not just localhost.
3. Review provider terms and record approval in PROVIDERS.md; confirm intended commercial/noncommercial use and expected request volume.
4. Review the committed package-lock.json and verify npm ci and the dependency audit pass on the final commit. Record evidence before marking the gate complete.
5. Obtain maintainer decisions on software license, image rights, privacy and release approval. Until all gates pass, retain evaluation-candidate designation.

| Deployed acceptance check | Expected result | Evidence/status |
|---|---|---|
| Desktop and mobile, fresh browser | Shell and icons load without errors | Pending |
| Online destination search | Explicit selection; no silent fallback | Pending |
| Current/3/7-day weather | Source and model timestamps; errors explicit | Pending |
| Driving estimates | Valid route; no live congestion claim | Pending |
| Visa checklist | No eligibility claim; matching authority only | Pending |
| Offline reload and upgrade | Local sample available; update notice and new version after closing tabs | Pending |
| Keyboard, zoom, screen reader, contrast | No blocking accessibility defects | Pending |
| Privacy/network inspection | No passport details transmitted; only documented provider requests | Pending |

Record device/browser, date, observed result and evidence for each check. Do not mark a gate passed merely because a workflow ran.

Dependency lock candidate supplied by maintainer and structurally reviewed; npm ci validation pending PR 13 checks.
