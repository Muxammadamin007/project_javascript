/* ============================================================
   Week 14.2 — Task 02: Student grade calculator (CLI)
   Reads students.json, averages three scores, assigns A–F and
   writes grades.json.

   node grades.js
   ============================================================ */

const fs = require("fs");
const path = require("path");

const here = (file) => path.join(__dirname, file);

const students = JSON.parse(fs.readFileSync(here("students.json"), "utf8"));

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

fs.writeFileSync(here("grades.json"), JSON.stringify(results, null, 2));

console.table(results);
console.log(`Saved ${results.length} results to grades.json`);
