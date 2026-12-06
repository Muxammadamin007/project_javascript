# Week 14.1 — GitHub API Portfolio

Live: https://muxammadamin007.github.io/project_javascript/week14_1/

This folder contains the production build of the Week 14.1 homework. The
application itself is maintained in
[Muxammadamin007/Portfolio](https://github.com/Muxammadamin007/Portfolio).

## Checklist

- `src/hooks/useFetch.js` returns `{ data, loading, error, reload }`, checks
  `res.ok`, handles `204 No Content` and aborts stale requests.
- `/projects` fetches `users/Muxammadamin007/repos` and filters by language
  with `useState` + `.filter()`.
- `/projects/:name` fetches the repository and its last three commits.
- `/about` fetches the GitHub profile: avatar, bio, followers, following and
  public repository count.
- Loading, error, rate-limit and empty states include a retry button.
- Deployed to GitHub Pages.

## Build

The build uses the course-repository base path:

```bash
npm run build -- --base=/project_javascript/week14_1/
```

The output is copied into this folder. The editorial design, page copy and
curated project notes stay in `src/data.js`; repository metadata and commits
are live GitHub API data.
