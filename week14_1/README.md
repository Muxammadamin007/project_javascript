# Week 14.1 — API Integration

Live: https://muxammadamin007.github.io/project_javascript/week14_1/

The complete Week 14 Monday deliverable in one React app: the GitHub-powered
portfolio (40%), exercises 1–4 (30%) and the practice challenge (30%).

## Deliverables

| Part | Weight | Where |
|------|--------|-------|
| GitHub-powered portfolio — deployed site, `useFetch`, projects + language filter, repo detail with last 3 commits, profile page | 40% | `/`, `/projects`, `/projects/:name`, `/about` |
| Exercises 1–4 with answers and two live demos | 30% | `/notes` |
| Practice challenge — GitHub repository explorer with username input, loading / 404 states, cards and language filter | 30% | `/explorer` |

## Tasks

| # | Task | Where |
|---|------|-------|
| 01 | `useFetch` hook — `{ data, loading, error, reload }`, checks `res.ok`, skips `204`, aborts stale requests, 5-minute cache | `source/src/hooks/useFetch.js` |
| 02 | Repository list from `GET /users/:user/repos?sort=updated&per_page=10` | `source/src/pages/Projects.jsx` |
| 03 | Language filter with `useState` + `.filter()`, live counts per language | `source/src/pages/Projects.jsx` |
| 04 | Repository detail at `/projects/:name` with metadata and the last three commits | `source/src/pages/ProjectDetail.jsx` |
| 05 | GitHub profile at `/about` — avatar, bio, followers, following, public repos | `source/src/pages/About.jsx` |
| 06 | Home dashboard — live profile card, repo / follower / star / language totals, route map | `source/src/pages/Home.jsx` |
| 07 | Exercises 1–4 — answers plus a live post fetch and a status / content-type check | `source/src/pages/Notes.jsx` |
| 08 | Practice challenge — any username, `per_page=10&sort=updated`, 404 handling, clickable cards, language filter | `source/src/pages/Explorer.jsx` |
| 09 | Loading, error, rate-limit, empty and 404 states with retry | `source/src/components/FetchState.jsx` |

## Routes

- `/` — assignment brief, live signal, at-a-glance totals, deliverables
- `/projects` — repositories + language filter
- `/projects/:name` — repository metadata and last three commits
- `/notes` — exercises 1–4, live demos and cheat sheet
- `/explorer` — practice challenge
- `/about` — live GitHub profile
- `*` — catch-all 404

Clean `BrowserRouter` URLs are supported on GitHub Pages by `../404.html`,
which forwards deep links back to `?/path`; `index.html` restores the real path
before React mounts.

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
- Exercise 2 and exercise 4 demos call JSONPlaceholder from the browser, so
  they also prove the CORS behaviour discussed in the lecture.
