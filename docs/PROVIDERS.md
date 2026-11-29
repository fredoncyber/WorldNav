# Provider register

| Provider | Purpose | Data sent | Release status |
|---|---|---|---|
| Open-Meteo geocoding / GeoNames | City search | City text | Terms, attribution, limits and connectivity pending |
| Open-Meteo forecast | Weather | Destination coordinates | Terms, attribution, limits and connectivity pending |
| FOSSGIS OSRM / OpenStreetMap | Driving estimates | Origin and destination coordinates | Terms, attribution, limits and connectivity pending |
| Government sites in js/visa.js | User-initiated verification | Ordinary navigation metadata | Link and content verification pending |

Review official provider policies at https://open-meteo.com/en/terms, https://routing.openstreetmap.de/about.html, https://www.openstreetmap.org/copyright and https://www.geonames.org/. Do not assume public endpoints authorize commercial or high-volume usage. Record reviewer, date, applicable terms, attribution, limits and decision before release. No current visa rules are maintained by WorldNav.

## Acceptance record template

For each provider record the official terms URL, review date, permitted use, attribution wording, quota/rate limits, privacy implications, observed HTTP response and reviewer decision. Test only low-volume representative requests; do not load-test public services. Verify government links manually against the destination authority and record the date; link availability alone does not verify entry requirements.

Provider approval remains pending. The current browser cooldown is not centralized quota enforcement.

## Published attribution and unresolved provider approval (2026-11-29)

The application footer now links to **Open-Meteo** for geocoding and model-weather forecasts, **GeoNames** for geocoding data, and **© OpenStreetMap contributors** for routing data, plus an OpenStreetMap **fix the map** link. This is presentation-only attribution; the routing algorithm, rate limits and data sent have not changed.

- **Open-Meteo free service:** Official terms restrict the free API to noncommercial usage and list fewer than 10,000 calls/day, 5,000/hour and 600/minute. API data are CC BY 4.0 with attribution, but a data license does **not** replace an API-service usage agreement. Commercial intent, expected traffic, terms acceptance, monitoring and any paid-plan decision are **pending**. Source: https://open-meteo.com/en/terms .
- **FOSSGIS OSRM:** The published service information requests OSM attribution, a fix-the-map link, a valid user agent or referrer where applicable, at most one request per second, and no scraping or heavy usage. WorldNav has **no cross-visitor quota enforcement** because clients call the shared endpoint directly; public-demo suitability and production provider choice remain **pending**. Source: https://routing.openstreetmap.de/about.html .
- **OpenStreetMap data:** Attribution is linked in the interface; ODbL requirements still need maintainer review for intended distribution. Source: https://www.openstreetmap.org/copyright .
- **GeoNames:** Its attribution/source policy and any commercial-use implications must be checked and recorded separately before launch. Source: https://www.geonames.org/ .

Record the date, reviewer and decision for each provider; this section does **not** declare approval.

## Observed rate-limit incident — 2026-11-29

The production acceptance workflow run [46298251265](https://github.com/fredoncyber/WorldNav/actions/runs/46298251265) returned **HTTP 429** from Open-Meteo forecast at 18:59:58 UTC, with `X-RateLimit-Remaining: 0` and `Retry-After: 18055`. City geocoding returned HTTP 200. This quota may reflect a shared GitHub Actions runner IP or other provider accounting; it does **not** establish that the maintainer or every WorldNav visitor exhausted a quota. Do not bypass rate limits or repeatedly retry. Check provider terms and capacity before production use.

The application now distinguishes HTTP 429 from other weather errors and temporarily suppresses repeated requests in that browser tab, honoring a supported Retry-After value. This is **not** a substitute for server-side quotas, provider licensing, monitoring or a production service agreement. Live acceptance intentionally fails when a required provider returns 429, rather than reporting misleading success.
