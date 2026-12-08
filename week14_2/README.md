# Week 14.2 — Node.js tasks

Live: https://muxammadamin007.github.io/project_javascript/week14_2/

Four Node.js builds, deployed as one React app. The Node code itself lives in
`server/`; GitHub Pages is static, so the server page previews the same routes
in the browser and the source is shown in full.

## Tasks

| # | Task | Page | Source |
|---|------|------|--------|
| 01 | Node.js server — http module, `/`, `/time`, `/data`, `/api/projects`, `/api/grades`, 404, dotenv port | `/node-server` | `server/server.js` |
| 02 | Student grade calculator — read JSON, average, A–F, write results; live browser calculator + sample run | `/grade-calculator` | `server/grades.js`, `server/students.json` |
| 03 | Node.js practice exercises — sync vs async, module.exports, file sizes, safe JSON reads | `/exercises` | `source/src/data.js` |
| 04 | React portfolio with Node.js — loads projects from `/api/projects`, falls back to bundled data | `/portfolio` | `source/src/pages/Portfolio.jsx` |

## Run the Node server

```bash
cd server
npm install
cp .env.example .env
npm start          # http://localhost:3000
```

`server.js` also serves the built client from `week14_2/` when
`index.html` and `assets/` exist, so the portfolio can run on the same server.

Grade CLI:

```bash
cd server
npm run grades     # writes grades.json and prints a table
```

## Build the client

```bash
cd source
npm install
npm run build      # base is /project_javascript/week14_2/
```

Copy `source/dist/*` next to this README. `vite.config.js` sets the Pages base
path; `../404.html` forwards deep links such as `/node-server` back into the
SPA.

## Notes

- The deployed server page is explicitly labelled a static preview; routes and
  data match `server/server.js`.
- The portfolio tries `http://localhost:3000/api/projects` when you press
  "Load from Node API" and keeps the bundled list if the server is offline.
- No API keys are used.
