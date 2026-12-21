<p align="center"><img src="assets/banner.svg" alt="Shield OS" width="720"></p>

# shield-os

**A browser privacy check for everyday users and trainers: it shows what any website can learn about you (public IP and ISP, WebRTC-leaked addresses, your DNS resolver, fingerprint signals), then explains censorship, surveillance programs and the tools that reduce exposure.** React, runs in the browser, no backend.

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/React-18-61DAFB.svg)](package.json)
[![Vite](https://img.shields.io/badge/build-Vite-646CFF.svg)](vite.config.js)
[![Last commit](https://img.shields.io/github/last-commit/zwanski2019/shield-os)](https://github.com/zwanski2019/shield-os/commits/main)
[![GitHub stars](https://img.shields.io/github/stars/zwanski2019/shield-os?style=social)](https://github.com/zwanski2019/shield-os/stargazers)

[Features](#features) • [Install](#install) • [Usage](#usage) • [How it works](#how-it-works) • [Contributing](#contributing)

> **Status: prototype.** The dashboards are educational. A detected value is not proof of surveillance or compromise, and an absent value is not proof of privacy.

## Features

**🛡️ Privacy Scan**
- Public IP, ISP/organisation, city and country, with a hint when the network looks like a VPN, Tor, proxy or cloud host.
- WebRTC leak test: gathers ICE candidates and flags any non-private address a page can see even behind a VPN.
- DNS resolver check: which resolver answers for you (DNS-over-HTTPS lookup of `whoami.akamai.net`).
- Fingerprint signals: user agent, language, screen size, timezone, CPU cores, device memory, touch support, Do Not Track, canvas hash, plugin count, cookies.
- An overall verdict (safe / warning / danger) and a hardening checklist.

**📊 Privacy Score** (extended view): one 0 to 100 score with a gauge and per-signal threat bars.

**🌍 Censorship Map**: reachability of commonly blocked sites from your network (plus any URL you enter), and a country-by-country summary of censorship and surveillance law.

**🔬 Surveillance Intel**: short explainers on programs such as PRISM, Tempora, Five Eyes, SORM-3 and EU Chat Control.

**🔧 Arsenal**: privacy tools (Tor Browser, Mullvad, ProtonVPN, uBlock Origin, Signal, Proton Mail, Tails, GrapheneOS, Bitwarden and more) with what each protects against.

Three views ship in this repo:

| View | Source file | URL |
|------|-------------|-----|
| Shield OS (default) | `shield-os.jsx` | `/` |
| Shield OS extended, with Privacy Score | `shield-os (1).jsx` | `/#/extended` |
| Privacy dashboard (compact) | `privacy-dashboard.jsx` | `/#/dashboard` |

## Install

Node.js 18+.

```bash
git clone https://github.com/zwanski2019/shield-os.git
cd shield-os
npm install
npm run dev          # http://localhost:5173
```

Static build for any host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, a USB stick):

```bash
npm run build        # outputs dist/, relative paths, no server needed
npm run preview      # serve dist/ locally to check it
```

[DEPLOY-GUIDE.html](DEPLOY-GUIDE.html) walks through Vercel, Cloudflare Pages, Netlify and GitHub Pages step by step.

Already have a React app? Each `.jsx` file is a self-contained component with a default export and only `react` as a dependency; drop it in and render it.

## Usage

1. Open the page with your normal setup and note the Privacy Scan result.
2. Turn on your VPN or open Tor Browser, reload, and compare: did the IP, ISP and DNS resolver change? Does WebRTC still show your real address?
3. Work through the checklist and the Arsenal tab, then re-test.
4. For workshops, open `/#/extended` for the Privacy Score gauge.

## How it works

Everything runs client-side in React. On load the page:

- calls `https://ipapi.co/json/` for your public IP, ISP and location,
- asks Cloudflare's DNS-over-HTTPS endpoint for `whoami.akamai.net`, which returns the resolver that queried on your behalf,
- opens an `RTCPeerConnection` to Google's public STUN server and reads the ICE candidates,
- reads `navigator`, `screen`, `Intl` and a canvas render for the fingerprint signals,
- for the Censorship Map, loads each site's `/favicon.ico` as an image and records reachable, blocked or timeout.

Nothing is stored or sent to a server run by this project. The third parties above (ipapi.co, Cloudflare, Google STUN and Google Fonts, and the sites probed in the Censorship Map) do see the requests your browser makes to them. Mention that on any public deployment.

## Privacy and responsible use

The dashboard processes browser and network characteristics that can be sensitive or identifying. Make collection transparent, keep it on the visitor's device, and do not add analytics or server-side collection without clear notice and consent. Do not use the signals to identify or track individuals, and do not publish raw IP addresses, unique fingerprints or browsing data in issue reports.

Browser behaviour varies: privacy protections, browser versions, network topology and permissions change which values are available. Use official browser and OS privacy documentation when interpreting results. This is not a guarantee of anonymity, protection from tracking, or a security audit.

## Contributing

Corrections to the censorship and surveillance data (with a source), new checks and UI fixes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md). Include browser and OS versions, expected versus actual behaviour and sanitized screenshots, never raw IP addresses or fingerprints. Security issues go through [private vulnerability reporting](SECURITY.md).

## More tools by @zwanski2019

- [huntleash](https://github.com/zwanski2019/huntleash): scope firewall for AI hacking agents: live bug bounty scope enforced at the hook, the proxy and MCP
- [forkgap](https://github.com/zwanski2019/forkgap): find the forks, release branches and vendored copies a security fix never reached
- [patchsiblings](https://github.com/zwanski2019/patchsiblings): learn bug patterns from a repo's own security fixes and find the unfixed siblings at HEAD
- [racepwn](https://github.com/zwanski2019/racepwn): HTTP/2 single-packet race condition harness (last-byte sync)
- [ssrfmap](https://github.com/zwanski2019/ssrfmap): blind SSRF detection with Interactsh out-of-band callback correlation
- [subtak](https://github.com/zwanski2019/subtak): subdomain takeover verification scanner
- [routez](https://github.com/zwanski2019/routez): API route fuzzer with a recon playbook engine and web GUI

## License

GPL-3.0 © Mohamed Zwanski ([@zwanski2019](https://github.com/zwanski2019)). See [LICENSE](LICENSE).
