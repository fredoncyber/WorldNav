# WorldNav — Global Travel Companion

<img src="icons/icon-512.png" width="280" alt="WorldNav original globe, compass, and airplane logo">

[Launch WorldNav](https://fredoncyber.github.io/WorldNav/) · [CI workflow](https://github.com/fredoncyber/WorldNav/actions/workflows/ci.yml)

WorldNav is a browser-based travel planning PWA, currently an **evaluation candidate**, not an approved production travel service. A passing CI check is not a production release approval.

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
npm ci --ignore-scripts
npx playwright install chromium
npm run test:browser
```

## Architecture

HTML and local CSS present the UI. ES modules in js/ implement destination matching, validated local data access, geocoding, weather/routing and travel checklists. The service worker caches the versioned local shell; external requests are not cached. GitHub Pages hosts static files; there is no application backend.

See [architecture](docs/ARCHITECTURE.md), [release checklist](docs/RELEASE.md), [live acceptance protocol](docs/ACCEPTANCE.md), [provider register](docs/PROVIDERS.md), [privacy](PRIVACY.md) and [security](SECURITY.md).

## Release verification

Review the [release acceptance checklist](docs/RELEASE.md) and [Lighthouse workflow](https://github.com/fredoncyber/WorldNav/actions/workflows/lighthouse.yml). Passing automated checks does not certify the deployed application. The committed lockfile is used by npm ci. Review dependency updates and regenerate the lockfile deliberately.

## Provider attribution

City search and model-weather data: [Open-Meteo](https://open-meteo.com/) (geocoding data from [GeoNames](https://www.geonames.org/)). Driving distances and durations: FOSSGIS OSRM using [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright); [report or fix map errors](https://www.openstreetmap.org/fixthemap). Attribution is also displayed in the application footer. Usage terms and production capacity remain under review; attribution alone does not authorize unrestricted API use.

## Version and release policy

The current branch is **Unreleased — evaluation candidate**. Cache identifier `v17` is a service-worker migration identifier, **not** a product version or a GitHub release. Do not create or advertise a `v1.0.0` tag until [all release gates](docs/RELEASE.md) have passed, the owner has approved a software license and image rights, and the changelog has been finalized. The maintainer has **not yet chosen a software license**; no repository-wide license is granted by the project at this stage. Public visibility is not a blanket reuse permission. See the [licensing decision record](docs/LICENSING.md) and [asset provenance and rights register](docs/ASSET_RIGHTS.md). The current compass-and-airplane WorldNav logo was supplied by the maintainer; its creation history, rights and applicable terms remain under review. The previous globe-and-hand logo was reported as AI-generated; the historical eagle artwork has unknown provenance. No trademark registration is claimed.

## Limitations

Live provider connectivity, usage terms, government links, accessibility and performance require release validation. Online attraction listings, traffic-aware routing and automated visa eligibility are not implemented. Do not rely on illustrative data for travel decisions. Software licensing, branding rights and historical image provenance remain unresolved release gates.
