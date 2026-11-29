# WorldNav — Global Travel Companion

![WorldNav icon](icons/icon-192.png)

[Launch WorldNav](https://fredoncyber.github.io/WorldNav/) · [CI workflow](https://github.com/fredoncyber/WorldNav/actions/workflows/ci.yml)

WorldNav is a browser-based travel planning PWA, currently a release candidate for evaluation, not a production-certified travel service.

## Capabilities

- Manual mode: five bundled demonstration destinations, illustrative weather and route data.
- Online mode: geographic search and explicit destination selection through Open-Meteo/GeoNames.
- Weather: current model estimates and three- or seven-day forecasts through Open-Meteo.
- Driving: origin selection and OSRM distance/duration estimates; no live congestion data.
- Travel documentation: local verification checklist and curated government entry points; no visa eligibility decisions.
- Offline: cached application and demonstration data after successful installation; external providers require connectivity.
- Responsive local CSS and automatic system color preference.

## Run locally

Requires Python 3; for tests, Node.js 22 and npm.

```sh
python3 -m http.server 8765
# Open http://localhost:8765
npm run check
npm test
npm install --ignore-scripts
npx playwright install chromium
npm run test:browser
```

## Architecture

HTML and local CSS present the UI. ES modules in js/ implement destination matching, validated local data access, geocoding, weather/routing and travel checklists. The service worker caches the versioned local shell; external requests are not cached. GitHub Pages hosts static files; there is no application backend.

See [architecture](docs/ARCHITECTURE.md), [release checklist](docs/RELEASE.md), [provider register](docs/PROVIDERS.md), [privacy](PRIVACY.md) and [security](SECURITY.md).

## Release verification

Review the [release acceptance checklist](docs/RELEASE.md) and [Lighthouse workflow](https://github.com/fredoncyber/WorldNav/actions/workflows/lighthouse.yml). Passing automated checks does not certify the deployed application. A manual dependency-lock workflow generates a reviewable lockfile artifact; commit the reviewed lockfile before switching to npm ci.

## Limitations

Live provider connectivity, usage terms, government links, accessibility and performance require release validation. Online attraction listings, traffic-aware routing and automated visa eligibility are not implemented. Do not rely on illustrative data for travel decisions. No software license is asserted pending maintainer selection.
