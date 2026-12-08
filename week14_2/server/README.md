# Week 14.2 — Node.js server

Real Node.js code for the deployed Week 14.2 pages.

```
server/
  server.js        http server, 5 API routes, static client
  grades.js        CLI: students.json → grades.json
  students.json    five students, three scores each
  projects.json    data behind /api/projects
  .env.example     PORT=3000
```

## Run

```bash
cd week14_2/server
npm install
cp .env.example .env
npm start
```

Then open http://localhost:3000.

## Routes

| Method | Path | Response |
|--------|------|----------|
| GET | `/` | plain-text welcome |
| GET | `/time` | current ISO + local time |
| GET | `/data` | `students.json` |
| GET | `/api/projects` | `projects.json` |
| GET | `/api/grades` | averages + letter grades |
| GET | anything else | JSON 404 |

The server also serves the built React app from `week14_2/` when
`index.html` and `assets/` exist, so the portfolio task runs on Node.

## Grade CLI

```bash
npm run grades
```

Reads `students.json`, prints a table and writes `grades.json`.

## Deploy note

GitHub Pages cannot execute Node.js. The deployed `/node-server` page
reproduces the routes in the browser with the same data and labels itself as a
static preview; the code above is the real implementation.
