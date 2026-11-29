# Architecture and trust boundaries

Browser UI → app.js → destinations.js/data.js (local examples), geocoding.js (city search), travel.js (weather and routes), visa.js (local checklist).

Static GitHub Pages hosting serves HTML, CSS, ES modules, manifest and service worker. No backend, account system or confidential credentials. External HTTPS requests are restricted by meta CSP to named providers. The policy does not provide HTTP frame-ancestors protection.

The service worker installs a versioned shell using reload requests, serves cached shell resources first and removes older scoped caches on activation. Existing clients may need to close all app tabs before the new worker activates. This reduces version mixing but does not guarantee atomic hosting deployment. External API responses are not cached.

Trust boundaries: user inputs, bundled data, external provider responses, external government navigation. Use textContent, validate response shapes, avoid secrets, and treat provider results as untrusted. Visa details stay in browser memory. See PRIVACY.md and SECURITY.md.
