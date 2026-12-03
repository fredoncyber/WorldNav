# WorldNav — physical-device and manual accessibility acceptance

**Status:** Not performed / no owner sign-off recorded.  
**Application revision to validate:** `6bb5db52f713549002d278cbc22b575b08351127` (PR #19 merge); if `main` changes, record the actual deployed commit and repeat affected checks.  
**Test URL:** https://fredoncyber.github.io/WorldNav/

This is an execution checklist, **not a claim that the tests passed**. Use sample destinations and synthetic checklist data only. Do not enter actual passport numbers, private credentials or personal travel documents. Record tester, date, device model, OS version, browser, tested deployment SHA, results and issue links in a local/private test record before release.

## Devices and test environment

| Field | iOS/iPadOS test | Android test |
|---|---|---|
| Device / OS version | Pending | Pending |
| Browser / version | Safari: pending | Chrome: pending |
| Installed as home-screen app? | Pending | Pending |
| Tested deployment revision | Pending | Pending |
| Reviewer and date | Pending | Pending |

Use actual supported devices if available; the existing Chromium 320px and simulated-theme checks **do not** establish iOS or Android installation support.

## PWA and offline checks

- [ ] From a fresh browser session over HTTPS, load WorldNav and verify branding/icons and all four sections without broken assets.
- [ ] Add WorldNav to the home screen using the platform's supported installation method, and relaunch it.
- [ ] Verify readable layout and navigation in both portrait and landscape where supported; note any scrolling/clipping.
- [ ] After a successful online first load, disconnect network and reopen the installed app. Confirm local sample destination search works and examples remain explicitly labeled illustrative.
- [ ] While offline, attempt an online destination search and confirm a truthful error rather than misleading live data.
- [ ] Reconnect and confirm online geocoding, weather and routing requests operate without unnecessary repeated requests; do not stress public APIs.
- [ ] If a device has a prior `v13` service-worker installation, verify upgrade to the `v14` application shell without mixing old/new script versions; document reload/closed-tab behavior. If no such prior installation exists, mark **not tested**, not passed.
- [ ] Confirm offline reload, normal browser reload, switching tabs and reopening after app termination do not corrupt local state.
- [ ] Capture screenshots and concise reproduction steps for any failure without publishing identifying personal data.

## Manual accessibility checks

- [ ] Navigate through search, mode switch, destination selection, forecast controls, routing and visa checklist using keyboard only; focus order and visible focus must be usable.
- [ ] On an appropriate platform, use VoiceOver, TalkBack or another screen reader to verify headings, buttons, input labels, status updates and error announcements.
- [ ] Verify high-contrast usability of text, controls, links and focus indicators in both light/dark themes; record contrast measurements for any problematic component.
- [ ] Check 200% and 400% zoom/reflow on a desktop browser, including form controls and results, with no inaccessible clipped content.
- [ ] Test mobile text scaling/larger fonts, including 320px width and orientation changes.
- [ ] Verify status/error messages, particularly provider HTTP 429 responses, are perceivable without relying only on color.
- [ ] Record defects with severity, environment, evidence and retest result. An automated Lighthouse accessibility score of 100/100 is **not** a WCAG conformance certificate.

## Manual review and sign-off

| Gate | Result | Evidence location / reviewer / date |
|---|---|---|
| Physical iOS/iPadOS PWA | Pending | — |
| Physical Android PWA | Pending | — |
| Offline + service-worker upgrade | Pending | — |
| Screen-reader and keyboard navigation | Pending | — |
| 200%/400% zoom, contrast and responsive text | Pending | — |
| Device testing owner approval | Pending | — |

If a device class is explicitly excluded from the supported release, document that scope decision; do not silently count an untested device as passed. Keep all production release and provider/legal gates in [RELEASE.md](RELEASE.md) open until the maintainer approves the complete evidence.
