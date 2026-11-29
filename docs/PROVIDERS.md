# Provider register

| Provider | Purpose | Data sent | Release status |
|---|---|---|---|
| Open-Meteo geocoding / GeoNames | City search | City text | Terms, attribution, limits and connectivity pending |
| Open-Meteo forecast | Weather | Destination coordinates | Terms, attribution, limits and connectivity pending |
| FOSSGIS OSRM / OpenStreetMap | Driving estimates | Origin and destination coordinates | Terms, attribution, limits and connectivity pending |
| Government sites in js/visa.js | User-initiated verification | Ordinary navigation metadata | Link and content verification pending |

Review official provider policies at https://open-meteo.com/, https://routing.openstreetmap.de/, https://www.openstreetmap.org/copyright and https://www.geonames.org/. Do not assume public endpoints authorize commercial or high-volume usage. Record reviewer, date, applicable terms, attribution, limits and decision before release. No current visa rules are maintained by WorldNav.

## Acceptance record template

For each provider record the official terms URL, review date, permitted use, attribution wording, quota/rate limits, privacy implications, observed HTTP response and reviewer decision. Test only low-volume representative requests; do not load-test public services. Verify government links manually against the destination authority and record the date; link availability alone does not verify entry requirements.

Provider approval remains pending. The current browser cooldown is not centralized quota enforcement.

## Observed rate-limit incident — 2026-11-29

The production acceptance workflow run [46298251265](https://github.com/fredoncyber/WorldNav/actions/runs/46298251265) returned **HTTP 429** from Open-Meteo forecast at 18:59:58 UTC, with `X-RateLimit-Remaining: 0` and `Retry-After: 18055`. City geocoding returned HTTP 200. This quota may reflect a shared GitHub Actions runner IP or other provider accounting; it does **not** establish that the maintainer or every WorldNav visitor exhausted a quota. Do not bypass rate limits or repeatedly retry. Check provider terms and capacity before production use.

The application now distinguishes HTTP 429 from other weather errors and temporarily suppresses repeated requests in that browser tab, honoring a supported Retry-After value. This is **not** a substitute for server-side quotas, provider licensing, monitoring or a production service agreement. Live acceptance intentionally fails when a required provider returns 429, rather than reporting misleading success.
