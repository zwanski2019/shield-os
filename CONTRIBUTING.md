# Contributing

Fixes, new browser checks and corrections to the censorship and surveillance data are welcome.

## Dev setup

Node.js 18+.

```bash
git clone https://github.com/zwanski2019/shield-os
cd shield-os
npm install
npm run dev      # http://localhost:5173, views at /, /#/extended, /#/dashboard
npm run build    # must pass before a PR
```

## Guidelines

- Keep it client-side. No analytics, trackers or server-side collection. A new third-party request needs a reason in the PR and a line in the README's "How it works".
- Data changes (country entries, surveillance programs, tool list) need a public source link in the PR.
- Test in at least two browsers (for example Firefox and a Chromium browser), with and without a VPN if your change touches network checks.
- Screenshots in issues and PRs: blur IP addresses, locations and fingerprint values.

## Where things live

| Path | What it is |
|------|------------|
| `shield-os.jsx` | Default dashboard (Privacy Scan, Censorship Map, Surveillance Intel, Arsenal) |
| `shield-os (1).jsx` | Extended dashboard with the Privacy Score tab |
| `privacy-dashboard.jsx` | Compact privacy dashboard |
| `src/main.jsx` | Vite entry, picks a view from the URL hash |
| `DEPLOY-GUIDE.html` | Step-by-step hosting guide |
