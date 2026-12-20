# Changelog

## Unreleased — evaluation candidate (not v1.0.0)

- Add concise website search-description metadata and explicit polite screen-reader announcements for weather/routing updates; retain current interface and travel behavior. Refresh PWA cache to v18 and add browser regression coverage.

- Fix website header CSS overriding the enlarged WorldNav logo, enforce browser-computed image-size regression test, and refresh PWA cache to v17; no travel features changed.

- Repair the malformed 512px PWA logo, add PNG integrity regression tests, make header branding more legible, and refresh service-worker cache (v16).

- Updated all current site/PWA icons from the maintainer-supplied original compass/globe-and-airplane WorldNav logo; refreshed favicon link and service-worker shell cache (v15), with asset-rights questions still pending.

- Stabilized destination matching and removed misleading fallback results.
- Restored PWA manifest, local CSS and offline caching.
- Modularized JavaScript, added CSP and privacy/security guidance.
- Added unit and Chromium regression checks.
- Added opt-in global geographic search, weather and driving estimates.
- Added local travel-document verification checklist.
- Updated documentation and cache lifecycle for release review.
- PR #13 committed reproducible dependencies and CI npm-ci validation.
- PR #14 added public-deployment acceptance tests (a four-test run passed on the earlier application revision).
- PR #15 modernized the interface while preserving application logic.
- PR #16 improved weather rate-limit handling after a live HTTP 429 incident; PR checks passed.
- PR #17 merged provider-source attribution, corrected privacy disclosures, release evidence and explicit versioning guidance.
- The `main` branch now has required pull requests and separate quality, scan and Lighthouse checks.
- Licensing/asset-rights documentation records the maintainer's undecided software-license preference, reported AI-generated globe-and-hand logo, and unverified historical eagle provenance; no license is granted and no application behavior is changed.

- PR #19 merged provider-specific 429 diagnostics for geocoding and routing, cooldowns, local regression tests and a pending provider-compliance record; no provider or feature change.
- Recorded matching-commit GitHub Pages deployment and live acceptance evidence (5/5 passed on `6bb5db52`); physical-device, accessibility, privacy, provider and licensing approvals remain pending.

Production approval remains pending; see docs/RELEASE.md. Do not tag v1.0.0 or describe these changes as a published release.
