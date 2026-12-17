# shield-os

**Citizen privacy awareness dashboard prototype** exploring browser-exposed network and fingerprinting signals.

This repository currently contains JSX dashboard source rather than a packaged, production-ready privacy service. The source includes browser fingerprint collection and WebRTC ICE-candidate inspection. Treat the project as a prototype and review the implementation before deploying it or making security claims.

## Current capabilities

- Browser fingerprint signals such as user agent, language, screen dimensions, timezone, hardware concurrency, device memory, touch support, Do Not Track preference, canvas output, and plugin count.
- WebRTC ICE-candidate inspection to illustrate what network address information may be exposed to a page.
- A privacy-dashboard interface with visual indicators and explanatory content.

Browser behavior varies. Privacy protections, browser versions, network topology, and permissions can change which values are available. A detected value is not proof of surveillance or compromise, and an absent value is not proof of privacy.

## Project structure and setup

The repository currently provides JSX source files and does not include a package manifest or lockfile. It is not a standalone npm package. To experiment with the UI, integrate the selected JSX source into a React application that already has React configured, then follow that application's normal development and build process.

Before deployment, review every external request, permission, and data-retention path. Do not add analytics or server-side collection without clear notice and consent.

## Privacy and responsible use

The dashboard may process browser and network characteristics that can be sensitive or identifying. Make collection transparent, obtain consent, minimize retention, and avoid correlating signals to identify or track individuals. Do not publish raw IP addresses, unique fingerprints, or personal browsing data in issue reports.

Use official browser and operating-system privacy documentation when interpreting results. This dashboard is educational and informational; it is not a guarantee of anonymity, protection from tracking, or a comprehensive security audit.

## Contributing

Please include browser and OS versions, expected versus actual behavior, and sanitized screenshots. Keep reproduction cases local and do not attach raw IP addresses, unique fingerprints, or other personal data without the affected person's consent.

## Project discovery

Suggested GitHub topics: privacy, browser-privacy, web-security, fingerprinting, webrtc, javascript

Please review the [GPL-3.0 license](LICENSE) before reuse or redistribution.
