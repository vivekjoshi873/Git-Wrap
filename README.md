# gh wrapped

Your GitHub year, beautifully wrapped.

## What it is

Enter any GitHub username and get a Spotify Wrapped-style breakdown of their year on GitHub — commits, top language, streak, stars, and more.

## Why I built this

I wanted to build something people would actually share. Most portfolio projects sit in a repo and never get seen. This one gets posted on LinkedIn. It also let me practice: parallel API calls, client-side data processing, Framer Motion slide transitions, and html-to-image export.

## Technical decisions

- All GitHub API calls go through a Next.js API route so the token stays server-side and never hits the browser.
- Data processing is pure client-side JS — no database needed.
- Used `html-to-image` with `pixelRatio: 3` for high-res PNG export.
- `AnimatePresence` with `mode="wait"` for clean slide transitions.
- Client-side data fetching with a custom hook `useGitHubData`.
- Responsive design tailored for both mobile and desktop sharing.

## What I'd do differently

- Add a real contributions graph (GitHub's GraphQL API has this)
- Cache results in Redis so the same username doesn't re-fetch

## Stack

Next.js 15 · TypeScript · Framer Motion · html-to-image · GitHub REST API

[Live Demo](https://gh-wrapped-seven.vercel.app) · [View Source](https://github.com/vivekjoshi873/gh-wrapped)
