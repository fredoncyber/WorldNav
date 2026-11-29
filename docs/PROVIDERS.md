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

## PR #19 compliance and reliability implementation record (2026-11-29)

**Status: evaluation only; provider permission and production capacity have not been granted by this document.** This record distinguishes code-level safeguards from contractual service approval.

| Service / data | Current endpoint or role | Attribution or terms | Known usage constraints and unresolved decisions | Release decision |
|---|---|---|---|---|
| Open-Meteo weather | `api.open-meteo.com/v1/forecast` | Footer and weather result credit; https://open-meteo.com/en/terms | Free offering is intended for noncommercial use and publishes rate limits; rate-limited response observed in run 46298251265. Commercial use and capacity decision are pending. | **Pending** |
| Open-Meteo geocoding | `geocoding-api.open-meteo.com/v1/search` | Footer and city result credit; https://open-meteo.com/en/docs/geocoding-api | Open-Meteo general terms and geocoding-source license notices must be reconciled before commercial use. Direct browser requests have no aggregate quota enforcement. | **Pending** |
| GeoNames | Underlying geocoding location data | https://www.geonames.org/ and GeoNames attribution in footer | GeoNames attribution alone does not constitute permission to use the Open-Meteo-hosted service beyond its terms. | **Pending** |
| FOSSGIS OSRM | `routing.openstreetmap.de/routed-car/route/v1/driving/` | Footer credits FOSSGIS OSRM and © OSM contributors, with map-correction link; https://routing.openstreetmap.de/about.html | Public service requests no heavy usage and lists at most 1 request/second. WorldNav only limits requests per browser and cannot enforce aggregate limits; `no-referrer` remains under review. | **Pending** |
| OpenStreetMap | Routing data | © OpenStreetMap contributors and https://www.openstreetmap.org/copyright | ODbL obligations must be assessed for intended distribution; the app does not distribute a separate derived map database. | **Pending** |

### Implemented application reliability safeguards

- Distinguish HTTP 429 from ordinary failures for geocoding, weather and routing. Honor bounded `Retry-After` values when exposed through CORS; otherwise apply a conservative 60-second browser cooldown.
- Suppress repeated geocoding or routing provider requests during each browser tab's applicable cooldown. No automatic retries, quota circumvention, new endpoints or additional data collection were introduced.
- Leave successful destination selection, 3/7-day weather estimates, driving estimates and offline examples unchanged.
- Keep live acceptance strict: provider failures remain failures, and stubbed browser tests do not constitute provider approval.

### Explicit limitations and owner decisions

1. Confirm intended noncommercial versus commercial operation and anticipated request volume.
2. Obtain clarification on the hosted geocoding API's licensing conditions where published references differ.
3. Confirm FOSSGIS requirements for direct browser traffic, referrer identification, aggregate throughput and attribution.
4. Define a permitted, monitored service architecture before a high-traffic or commercial launch.
5. Verify actual deployed-commit behavior, provider access, physical-device tests and current licensing requirements.

**Do not mark this gate complete on the basis of PR #19 CI alone.** The existing footer attribution remains visible, but compliance is not equivalent to reliability or permission to use the public endpoints at scale.
