/* ============================================================
   Week 14.2 — content for the four Node.js tasks.
   Sample data, code listings and copy live here so the pages
   stay readable.
   ============================================================ */

export const STUDENTS = [
  { name: "Aziza Karimova", scores: [92, 88, 95] },
  { name: "Bekzod Tursunov", scores: [78, 84, 80] },
  { name: "Diyora Ismoilova", scores: [65, 72, 69] },
  { name: "Javohir Rasulov", scores: [55, 61, 58] },
  { name: "Malika Ergasheva", scores: [98, 91, 94] }
];

export const PROJECTS = [
  {
    title: "Student Grade Calculator",
    description:
      "A Node.js CLI that reads students.json, averages each score set, assigns A–F and writes grades.json.",
    stack: ["Node.js", "fs", "JSON"],
    path: "/grade-calculator",
    label: "Task 02"
  },
  {
    title: "Static Node Server",
    description:
      "A server built on the http module with four routes, a 404 fallback and a dotenv port.",
    stack: ["Node.js", "http", "dotenv"],
    path: "/node-server",
    label: "Task 01"
  },
  {
    title: "Node Practice Exercises",
    description:
      "Four exercises on sync vs async I/O, module exports, directory listing and JSON files.",
    stack: ["fs/promises", "path", "modules"],
    path: "/exercises",
    label: "Task 03"
  }
];

export const ENDPOINTS = [
  {
    path: "/",
    title: "Welcome",
    body: "Week 14.2 Node.js server\nRoutes: /time, /data, /api/projects",
    type: "text"
  },
  {
    path: "/time",
    title: "Server time",
    body: null,
    type: "time"
  },
  {
    path: "/data",
    title: "Students from disk",
    body: "students.json",
    type: "students"
  },
  {
    path: "/api/projects",
    title: "Portfolio projects",
    body: "projects.json",
    type: "projects"
  },
  {
    path: "/anything-else",
    title: "404 fallback",
    body: "Route not found",
    type: "error"
  }
];

export const SERVER_CODE = `const http = require("http");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const send = (res, status, body, type = "application/json") => {
  res.writeHead(status, { "Content-Type": type });
  res.end(typeof body === "string" ? body : JSON.stringify(body, null, 2));
};

const readJson = (file) =>
  JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));

const server = http.createServer((req, res) => {
  const url = new URL(req.url, \`http://\${req.headers.host}\`);

  if (url.pathname === "/") {
    return send(res, 200, "Week 14.2 Node.js server", "text/plain");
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

  send(res, 404, { error: "Route not found", path: url.pathname });
});

server.listen(PORT, () => {
  console.log(\`Server running at http://localhost:\${PORT}\`);
});`;

export const SERVER_PACKAGE = `{
  "name": "week14-2-server",
  "version": "1.0.0",
  "private": true,
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "dotenv": "^17.0.0"
  }
}`;

export const SERVER_ENV = `# .env — never commit this file
PORT=3000`;

export const STUDENTS_JSON = `[
  { "name": "Aziza Karimova", "scores": [92, 88, 95] },
  { "name": "Bekzod Tursunov", "scores": [78, 84, 80] },
  { "name": "Diyora Ismoilova", "scores": [65, 72, 69] },
  { "name": "Javohir Rasulov", "scores": [55, 61, 58] },
  { "name": "Malika Ergasheva", "scores": [98, 91, 94] }
]`;

export const GRADE_CODE = `const fs = require("fs");

const students = JSON.parse(fs.readFileSync("students.json", "utf8"));

const results = students.map((student) => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const average = total / student.scores.length;

  let grade;
  if (average >= 90) grade = "A";
  else if (average >= 80) grade = "B";
  else if (average >= 70) grade = "C";
  else if (average >= 60) grade = "D";
  else grade = "F";

  return { name: student.name, average, grade };
});

fs.writeFileSync("grades.json", JSON.stringify(results, null, 2));
console.table(results);`;

export const EXERCISES = [
  {
    number: "01",
    title: "Synchronous vs asynchronous file reading",
    question:
      "What is the difference between readFileSync() and readFile(), and which one belongs in a server?",
    answer:
      "readFileSync() blocks the event loop until the file is fully read, so every other request waits. readFile() is asynchronous: Node keeps serving other work while the operating system reads the file, then a callback fires. In a server, prefer the asynchronous form — one slow disk read should never freeze all connections.",
    code: `const fs = require("fs");

// blocking: nothing else runs until the file is done
const data = fs.readFileSync("students.json", "utf8");
console.log(data);

// non-blocking: the callback runs later
fs.readFile("students.json", "utf8", (err, data) => {
  if (err) return console.error(err.message);
  console.log(data);
});
console.log("this line runs before the async read finishes");`
  },
  {
    number: "02",
    title: "module.exports vs exports",
    question:
      "Two files export the same object — what actually goes wrong when you reassign exports?",
    answer:
      "exports starts as a reference to module.exports. Adding properties through either name works. Reassigning exports (exports = ...) only repoints the local variable; require() still returns the original object. Exporting a single function or class therefore requires module.exports = ....",
    code: `// student.js
exports.name = "Aziza";
exports.major = "Computer Engineering";

// app.js
const student = require("./student");
console.log(student.name); // Aziza

// one value instead of many
module.exports = function greet(name) {
  return \`Hello, \${name}!\`;
};`
  },
  {
    number: "03",
    title: "List files and their sizes",
    question:
      "Using fs/promises and path, print every file in the current directory with its size in bytes.",
    answer:
      "readdir() lists names, path.join() builds portable paths and stat() returns metadata. isFile() filters out directories, and the whole loop is awaited inside an async function so the event loop stays free.",
    code: `const fs = require("fs/promises");
const path = require("path");

async function listFiles(dir = ".") {
  const entries = await fs.readdir(dir);

  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const stats = await fs.stat(fullPath);

    if (stats.isFile()) {
      console.log(\`\${entry}: \${stats.size} bytes\`);
    }
  }
}

listFiles().catch(console.error);`
  },
  {
    number: "04",
    title: "Reading JSON safely",
    question:
      "Write an async helper that reads and parses a JSON file, and explain why try/catch is required.",
    answer:
      "readFile() rejects on a missing file and JSON.parse() throws on invalid text. Both failures surface as exceptions, so an async function needs try/catch (or the caller needs .catch) to turn them into a readable error instead of an unhandled rejection.",
    code: `const fs = require("fs/promises");

async function readJson(file) {
  try {
    const text = await fs.readFile(file, "utf8");
    return JSON.parse(text);
  } catch (error) {
    throw new Error(\`Could not read \${file}: \${error.message}\`);
  }
}

readJson("students.json")
  .then((students) => console.log(students.length, "students"))
  .catch((error) => console.error(error.message));`
  }
];

export const PORTFOLIO = {
  name: "Mukhammadamin Khakimov",
  role: "Frontend developer · React & Node.js",
  location: "Seoul, South Korea",
  intro:
    "A React portfolio served by a Node.js server. Project cards can come from /api/projects, which reads projects.json on the server, and fall back to bundled data when the API is not running.",
  skills: [
    "React",
    "React Router",
    "Vite",
    "Node.js",
    "Express / http",
    "REST APIs",
    "CSS"
  ],
  contact: {
    github: "https://github.com/Muxammadamin007",
    email: "mailto:khakimov@example.com"
  }
};
