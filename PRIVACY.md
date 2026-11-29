# WorldNav privacy notice

WorldNav currently searches bundled demonstration data in the browser. In manual mode search text stays local. Online mode sends the entered city name to Open-Meteo geocoding (GeoNames data); the provider may process IP addresses and request metadata. Online responses are not cached by the service worker, and the application does not request geolocation, accounts or passport details. The service worker stores application files and demonstration data in browser Cache Storage; clear site data to remove them. GitHub Pages hosting may process ordinary request metadata under GitHub's privacy policies. No analytics are implemented in the application. See https://open-meteo.com/ for provider information. Future live providers will require a revised notice before integration.

Weather and traffic examples are illustrative, not current. Verify travel documentation with official authorities.

Online weather requests send the selected destination coordinates to Open-Meteo. Online driving estimates send selected origin and destination coordinates to the FOSSGIS OSRM service (routing.openstreetmap.de), using OpenStreetMap data. These requests are user initiated and not cached by the application service worker. Providers may log request metadata. Driving estimates are not live traffic. Public endpoints are for evaluation subject to provider usage policies; production use requires review.

Travel-documentation inputs are processed locally in browser memory. WorldNav does not transmit or persist the checklist, request passport numbers, or automatically contact immigration authorities. Opening an official resource is a separate navigation subject to that site’s privacy policy.
