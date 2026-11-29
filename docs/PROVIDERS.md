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
