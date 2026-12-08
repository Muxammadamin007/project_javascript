/* ============================================================
   Week 14.2 — Task 01: Node.js server
   Built-in http module, fs for JSON data, dotenv for the port.
   Also serves the built React client from the parent folder so
   the portfolio task runs on the same server.

   npm install
   npm start
   ============================================================ */

const http = require("http");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const CLIENT = path.join(ROOT, "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store"
  });
  res.end(typeof body === "string" ? body : JSON.stringify(body, null, 2));
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
}

/* Serve the production build of the React app, if it exists. */
function serveClient(urlPath, res) {
  const relative = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const file = path.join(CLIENT, relative);

  if (!file.startsWith(CLIENT) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return false;
  }

  const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
  send(res, 200, fs.readFileSync(file), type);
  return true;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method !== "GET") {
    return send(res, 405, { error: "Method not allowed", method: req.method });
  }

  if (url.pathname === "/") {
    return send(res, 200, "Week 14.2 Node.js server\nRoutes: /time, /data, /api/projects", "text/plain; charset=utf-8");
  }

  if (url.pathname === "/time") {
    return send(res, 200, {
      iso: new Date().toISOString(),
      local: new Date().toLocaleString("en-GB")
    });
  }

  if (url.pathname === "/data") {
    return send(res, 200, readJson("students.json"));
  }

  if (url.pathname === "/api/projects") {
    return send(res, 200, readJson("projects.json"));
  }

  if (url.pathname === "/api/grades") {
    const students = readJson("students.json");

    const results = students.map((student) => {
      const total = student.scores.reduce((sum, score) => sum + score, 0);
      const average = total / student.scores.length;

      let grade = "F";
      if (average >= 90) grade = "A";
      else if (average >= 80) grade = "B";
      else if (average >= 70) grade = "C";
      else if (average >= 60) grade = "D";

      return { name: student.name, average, grade };
    });

    return send(res, 200, results);
  }

  if (serveClient(url.pathname, res)) return;

  if (url.pathname === "/index.html") {
    return send(res, 200, "Run `npm run build` in week14_2/source, then copy dist/* to week14_2/.", "text/plain; charset=utf-8");
  }

  send(res, 404, { error: "Route not found", path: url.pathname });
});

server.listen(PORT, () => {
  console.log(`Week 14.2 server running at http://localhost:${PORT}`);
  console.log("GET /  /time  /data  /api/projects  /api/grades");
});
