# Security policy

WorldNav is a demonstration travel PWA. Report vulnerabilities privately using the repository's private vulnerability reporting feature if enabled; otherwise contact the maintainer privately. Do not post credentials or personal data in public issues.

## Credential handling
Never commit unrestricted API keys, tokens or secrets. Browser API keys are public by design: restrict by exact allowed HTTPS referrers and required APIs, apply quotas and monitor usage. Keep confidential credentials in a server-side secret store. Rotate or revoke any previously exposed key and review usage and billing. Repository history and cloud settings require separate verification.

## Security boundaries
The current application uses same-origin application assets and explicitly allowlisted HTTPS geocoding, weather and routing providers, a meta CSP, safe DOM text rendering and validated local data. GitHub Pages does not provide application-controlled HTTP security headers; frame-ancestors requires an HTTP header and is not enforced by this meta policy. Review CSP and privacy requirements before enabling external providers.

Travel fields have no submission names, start disabled until handlers are installed, and CSP prohibits form navigation. Government links are shown only when the selected authority matches a recognized destination name. This is not verification of immigration rules.
