export function average(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

export function letterGrade(value) {
  if (value >= 90) return "A";
  if (value >= 80) return "B";
  if (value >= 70) return "C";
  if (value >= 60) return "D";
  return "F";
}

export function computeStudent(student) {
  const avg = average(student.scores);
  return {
    ...student,
    average: avg,
    grade: letterGrade(avg)
  };
}

export const GRADES = [
  { grade: "A", range: "90 – 100" },
  { grade: "B", range: "80 – 89" },
  { grade: "C", range: "70 – 79" },
  { grade: "D", range: "60 – 69" },
  { grade: "F", range: "below 60" }
];
