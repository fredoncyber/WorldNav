# Live deployment acceptance

Run the Live deployment acceptance workflow manually from main after GitHub Pages deployment completes. Verify the Pages deployment commit separately; the workflow tests the public URL, not necessarily the checkout commit. No provider mocks, retries, load tests or real personal data. One worker; nominally three geocoding, two weather and one routing request per run. Do not repeatedly rerun provider failures; review terms and quotas first.

## Automated criteria

- Austin destination selection, three- and seven-day forecast lengths and current model estimate.
- Weather preservation across feature navigation; San Antonio to Austin driving estimate with non-live-traffic disclosure.
- Synthetic Ghana/UK visa checklist, matching official link and mismatched authority rejection (not visa eligibility verification).
- 320px viewport, light/dark CSS background change, visible visa input and no horizontal overflow.
- Service worker control, offline reload, Paris sample and invalid local destination rejection.

Run locally with npm ci --ignore-scripts, npx playwright install chromium, then npx playwright test --config=playwright.acceptance.config.js. This contacts live public providers.

## Evidence and triage

Download live-acceptance-evidence from the run. Record run URL, date, tested URL, deployed commit, test outcome and any failure screenshots/traces. Traces contain synthetic inputs and public provider responses; do not use real personal data. Distinguish provider outage/rate limit, deployment mismatch, runner/network failure and application defect before remediation. Weather and routing are separate scenarios so a provider-specific failure does not block checking the other. HTTP 429 is a provider rate-limit failure and remains a failed acceptance gate; honor Retry-After and investigate provider capacity before another live attempt. A failed or skipped test is not a passed gate.

## Manual gates

Test installation on supported physical Android/iOS devices, actual system theme, mobile usability, screen reader and zoom, and update across deployed versions. Verify government links and provider terms separately. Browser emulation does not certify physical device compatibility. No production approval until all release gates in RELEASE.md are satisfied.

## Evidence history and final revision

- [Run 46296458800](https://github.com/fredoncyber/WorldNav/actions/runs/46296458800): 4/4 passed **before PR #15** and is not final-revision approval.
- [Run 46298251265](https://github.com/fredoncyber/WorldNav/actions/runs/46298251265): 3/4 passed after redesign; Open-Meteo forecast returned HTTP 429, with `Retry-After: 18055` recorded in browser trace.
- PR #16 added diagnostics and split the combined route/weather test into independent tests.
- [Run 46299655692](https://github.com/fredoncyber/WorldNav/actions/runs/46299655692): 5/5 passed on `82697979cffdf735db2680b033e979520b857601` (earlier PR #16 revision); this does not substitute for the latest revision.
- **[Run 46786790265](https://github.com/fredoncyber/WorldNav/actions/runs/46786790265)**: **5/5 passed** on **2026-12-02 01:23 UTC** (2026-12-01 19:23 America/Chicago), workflow checkout SHA `6bb5db52f713549002d278cbc22b575b08351127`. The automated suite exercised live geocoding/routing, current/3/7-day model weather, synthetic visa checklist, 320px mobile viewport/theme emulation, and service-worker offline reload. [GitHub Pages deployment run 46320783988](https://github.com/fredoncyber/WorldNav/actions/runs/46320783988) separately reports a successful deployment for the **same SHA**. This is a matching-revision deployment and acceptance evidence pair, not independent browser-level verification that every client fetched that precise revision.
- The current application revision's **automated deployed acceptance gate is evidenced as passed**; if application files or deployment revision change, repeat the applicable test. Do not relabel an unavailable provider as a passed functional test.

Record the actual Pages deployment revision independently from the workflow checkout SHA. The latest documented acceptance and deployment runs use matching SHA `6bb5db52`. Manual physical-device and accessibility requirements are tracked in [DEVICE_ACCESSIBILITY_CHECKLIST.md](DEVICE_ACCESSIBILITY_CHECKLIST.md); no device sign-off is claimed.
