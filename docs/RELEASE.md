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
