import { useMemo, useState } from "react";
import { GRADE_CODE, STUDENTS } from "../data";
import { computeStudent, GRADES } from "../utils/grades";

const EMPTY = { name: "", s1: "", s2: "", s3: "" };

function toScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

function GradeCalculator() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [results, setResults] = useState([]);

  const sample = useMemo(() => STUDENTS.map(computeStudent), []);

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();

    const next = {};
    const name = form.name.trim();
    const scores = [toScore(form.s1), toScore(form.s2), toScore(form.s3)];

    if (!name) next.name = "Enter the student's name.";
    scores.forEach((score, index) => {
      if (Number.isNaN(score)) next[`s${index + 1}`] = "Enter a score.";
      else if (score < 0 || score > 100)
        next[`s${index + 1}`] = "Use 0 – 100.";
    });

    setErrors(next);
    if (Object.keys(next).length) return;

    const calculated = computeStudent({ name, scores });

    setResults((prev) => [
      { ...calculated, key: `${name}-${Date.now()}` },
      ...prev
    ]);
    setForm(EMPTY);
  };

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Task 02 · Student grade calculator</span>
          <h1>
            Average and <em>grade.</em>
          </h1>
          <p className="lede">
            The Node.js program reads <code>students.json</code>, reduces three
            scores to an average, assigns a letter grade and writes{" "}
            <code>grades.json</code>. This page performs the same calculation in
            the browser so you can try it.
          </p>
        </div>
      </div>

      <div className="grade-layout">
        <form className="grade-form" onSubmit={submit} noValidate>
          <span className="kicker">Try the calculator</span>

          <label htmlFor="student-name">Student name</label>
          <input
            id="student-name"
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="e.g. Aziza Karimova"
            autoComplete="off"
          />
          {errors.name ? <span className="field-error">{errors.name}</span> : null}

          <div className="score-grid">
            {[1, 2, 3].map((index) => (
              <div key={index}>
                <label htmlFor={`score-${index}`}>Subject {index}</label>
                <input
                  id={`score-${index}`}
                  type="number"
                  min="0"
                  max="100"
                  inputMode="numeric"
                  value={form[`s${index}`]}
                  onChange={update(`s${index}`)}
                  placeholder="0 – 100"
                />
                {errors[`s${index}`] ? (
                  <span className="field-error">{errors[`s${index}`]}</span>
                ) : null}
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button type="submit" className="button solid">
              Calculate grade ↗
            </button>
            <button
              type="button"
              className="button"
              onClick={() => {
                setForm(EMPTY);
                setErrors({});
              }}
            >
              Clear
            </button>
          </div>

          <div className="grade-scale">
            {GRADES.map((item) => (
              <span className={`grade-chip grade-${item.grade}`} key={item.grade}>
                {item.grade} · {item.range}
              </span>
            ))}
          </div>
        </form>

        <div className="grade-results">
          <div className="grade-results-head">
            <div>
              <span className="kicker">This session</span>
              <h2>Calculated results</h2>
            </div>
            <button
              type="button"
              className="back-link"
              onClick={() => setResults([])}
              disabled={!results.length}
            >
              Clear results
            </button>
          </div>

          {results.length ? (
            <div className="result-cards">
              {results.map((result) => (
                <div className="result-card" key={result.key}>
                  <div>
                    <strong>{result.name}</strong>
                    <span>{result.scores.join(" · ")}</span>
                  </div>
                  <div className="result-numbers">
                    <span className="result-average">
                      {result.average.toFixed(1)}
                    </span>
                    <span className={`grade-badge grade-${result.grade}`}>
                      {result.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="panel-note">
              Nothing calculated yet. Add a name and three scores, or look at the
              sample results below.
            </p>
          )}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Original Node.js run</span>
            <h2>
              students.json<em>.</em>
            </h2>
          </div>
          <span className="section-note">
            computed with map + reduce
            <br />
            exactly like the CLI script
          </span>
        </div>

        <div className="grade-table">
          <div className="grade-table-head">
            <span>Student</span>
            <span>Scores</span>
            <span>Average</span>
            <span>Grade</span>
          </div>
          {sample.map((student) => (
            <div className="grade-table-row" key={student.name}>
              <span>{student.name}</span>
              <span className="mono-cell">{student.scores.join(" · ")}</span>
              <span>{student.average.toFixed(1)}</span>
              <span>
                <span className={`grade-badge grade-${student.grade}`}>
                  {student.grade}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">How it works</span>
            <h2>
              Four steps<em>.</em>
            </h2>
          </div>
        </div>

        <div className="step-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Read the file</h3>
            <p>
              <code>readFileSync()</code> returns the text and{" "}
              <code>JSON.parse()</code> turns it into an array of students.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Average the scores</h3>
            <p>
              <code>reduce()</code> sums the three values; dividing by{" "}
              <code>scores.length</code> keeps it correct for any subject count.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Assign a grade</h3>
            <p>
              An if / else chain maps 90, 80, 70 and 60 to A, B, C and D;
              everything lower becomes F.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">04</span>
            <h3>Save the results</h3>
            <p>
              <code>writeFileSync()</code> stores the new array in{" "}
              <code>grades.json</code>; <code>console.table()</code> prints it.
            </p>
          </article>
        </div>

        <pre className="code-block">
          <code>{GRADE_CODE}</code>
        </pre>
      </section>
    </section>
  );
}

export default GradeCalculator;
