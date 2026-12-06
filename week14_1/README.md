# Week 14.1 — GitHub API Assignment

Live: https://muxammadamin007.github.io/project_javascript/week14_1/

A standalone React + Vite implementation of the Week 14.1 brief. It is an
assignment build, not the personal portfolio: four screens, one reusable
`useFetch` hook and nothing but live GitHub REST API data.

## Tasks

| # | Task | Where |
|---|------|-------|
| 01 | `useFetch` hook — `{ data, loading, error, reload }`, checks `res.ok`, skips `204`, aborts stale requests, 5-minute cache | `source/src/hooks/useFetch.js` |
| 02 | Repository list from `GET /users/:user/repos?sort=updated&per_page=10` | `source/src/pages/Projects.jsx` |
| 03 | Language filter with `useState` + `.filter()`, live counts per language | `source/src/pages/Projects.jsx` |
| 04 | Repository detail at `/projects/:name` with metadata and the last three commits | `source/src/pages/ProjectDetail.jsx` |
| 05 | GitHub profile at `/about` — avatar, bio, followers, following, public repos | `source/src/pages/About.jsx` |
| 06 | Loading, error, rate-limit, empty and 404 states with retry | `source/src/components/FetchState.jsx` |
| 07 | Home dashboard — live profile card, public repos / followers / total stars / language totals, route map | `source/src/pages/Home.jsx` |

## Routes

- `/` — assignment brief, endpoint list, task checklist
- `/projects` — repositories + language filter
- `/projects/:name` — repository metadata and last three commits
- `/about` — live GitHub profile
- `*` — catch-all 404

Clean `BrowserRouter` URLs are supported on GitHub Pages by
`../404.html`, which forwards deep links back to `?/path`; `index.html`
restores the real path before React mounts.

## Build

The deployed files (`index.html`, `assets/`) are the production build. The
source lives in `source/`.

```bash
cd source
npm install
npm run build        # base is /project_javascript/week14_1/
```

`vite.config.js` already sets the Pages base path. Copy `source/dist/*` next to
this README after a rebuild.

## Notes

- No token is used. The unauthenticated GitHub API allows 60 requests per hour
  per address, so successful responses are cached in memory for five minutes.
- Data is live: repository counts, commit SHAs, follower totals and the avatar
  all come from `api.github.com` on every uncached load.
