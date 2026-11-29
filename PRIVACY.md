# WorldNav privacy notice

_Last reviewed for release-candidate wording: 2026-11-29. Final release-owner approval is pending._

## Modes and information sent

WorldNav is a static browser application hosted on GitHub Pages. **Manual mode** searches bundled demonstration destinations locally in your browser; search text is not sent to WorldNav servers. **Online destination search** sends the entered city name to Open-Meteo's geocoding service, which uses GeoNames data. WorldNav does not request device GPS location.

When you select a city and request a forecast, the browser sends the destination's latitude and longitude to Open-Meteo. When you request a driving estimate, the browser sends the selected origin and destination coordinates to the FOSSGIS OSRM service at routing.openstreetmap.de, using OpenStreetMap data. These operations require internet access. External services may process your IP address, request details and other technical metadata under their own privacy notices and retention practices. Refer to [Open-Meteo terms and privacy](https://open-meteo.com/en/terms) and [FOSSGIS routing privacy information](https://routing.openstreetmap.de/about.html).

## Travel-document checklist

The checklist asks for **passport nationality, destination country, passport type, travel purpose, duration and an optional selected government resource**. WorldNav processes these fields locally in browser memory and does not send them to the application's external geocoding, weather or routing endpoints. It does not ask for passport numbers or scans of identity documents, transmit or persist a checklist on a WorldNav server, or perform visa eligibility checks. Following a government link is a separate, user-initiated navigation governed by that website's privacy practices.

## Browser storage and hosting

The service worker caches application files, icons and bundled demonstration data in browser Cache Storage so manual examples can work offline. It does **not** cache third-party geocoding, forecast or routing API responses. Clear this site's browser storage to remove the cached files. GitHub Pages and the API providers may retain ordinary server/request logs independently of WorldNav. No accounts or application analytics are currently implemented.

## Accuracy and future changes

Bundled weather and driving examples are **illustrative**, not current conditions. Live weather is a model estimate; routing estimates are **not live traffic**. Travel-documentation requirements must be checked with official authorities. External provider access is subject to usage limits; service failures are possible. Provider licensing and final privacy approval remain open release gates. This notice must be updated before adding accounts, analytics, additional providers, document uploads, or other processing.
