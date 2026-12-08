import { Link } from "react-router-dom";
import { EXERCISES } from "../data";

function Exercises() {
  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Task 03 · Node.js practice</span>
          <h1>
            Four <em>exercises.</em>
          </h1>
          <p className="lede">
            File system, modules and JSON — the parts of Node.js that every
            server task builds on. Each exercise has the question, an answer and
            the code that proves it.
          </p>
        </div>

        <Link to="/node-server" className="button">
          See it in the server ↗
        </Link>
      </div>

      <div className="exercise-list">
        {EXERCISES.map((exercise) => (
          <article className="exercise-card" key={exercise.number}>
            <span className="exercise-number">
              Exercise {exercise.number}
            </span>
            <h2>{exercise.title}</h2>
            <p className="exercise-question">{exercise.question}</p>
            <p className="exercise-answer">{exercise.answer}</p>
            <pre className="code-block small">
              <code>{exercise.code}</code>
            </pre>
          </article>
        ))}
      </div>

      <section className="section split">
        <div>
          <span className="kicker">Why it matters</span>
          <h2>
            The server uses <em>all four.</em>
          </h2>
          <p className="lede">
            The Week 14.2 server reads JSON with the file system, exports its
            helpers as a module and keeps its request handling asynchronous so
            one slow file never blocks the next visitor.
          </p>
        </div>

        <aside className="brief-card">
          <span className="kicker">Next</span>
          <h3>Grade calculator</h3>
          <p>
            The next task puts <code>fs</code>, <code>JSON.parse</code>,{" "}
            <code>map</code>, <code>reduce</code> and if / else together in one
            script.
          </p>
          <Link to="/grade-calculator" className="button solid">
            Open task 02 ↗
          </Link>
        </aside>
      </section>
    </section>
  );
}

export default Exercises;
