import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

const POST_URL = "https://jsonplaceholder.typicode.com/posts/1";

/* Exercise 2 — fetch one post on mount, show title or error. */
function PostDemo() {
  const { data, loading, error } = useFetch(POST_URL);

  if (loading) return <p className="muted-line">Loading post #1…</p>;
  if (error) return <p className="muted-line">Error: {error.message}</p>;

  return (
    <p className="demo-result">
      <span className="demo-label">Live result</span>
      #{data.id} · {data.title}
    </p>
  );
}

/* Exercise 4 — inspect status code and content-type in the browser. */
function StatusDemo() {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const res = await fetch(POST_URL);
      const type = res.headers.get("content-type");
      setResult({
        status: res.status,
        ok: String(res.ok),
        type,
        json: type?.includes("application/json") ? "yes" : "no"
      });
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="demo-panel">
      <button type="button" className="button" onClick={run} disabled={busy}>
        {busy ? "Running…" : "Run the request ↗"}
      </button>

      {result ? (
        result.error ? (
          <p className="muted-line">Request failed: {result.error}</p>
        ) : (
          <div className="demo-readout">
            <span>
              status <strong>{result.status}</strong>
            </span>
            <span>
              res.ok <strong>{result.ok}</strong>
            </span>
            <span>
              content-type <strong>{result.type}</strong>
            </span>
            <span>
              JSON? <strong>{result.json}</strong>
            </span>
          </div>
        )
      ) : (
        <p className="muted-line">
          The button logs <code>res.status</code> and{" "}
          <code>res.headers.get("content-type")</code>.
        </p>
      )}
    </div>
  );
}

const EXERCISES = [
  {
    number: "01",
    question: "Why can't the useEffect callback itself be async?",
    answer:
      "An async function always returns a Promise. React expects the effect to return either nothing or a cleanup function; a Promise is ignored, so the cleanup never runs. Define an async function inside the effect and call it, then return the cleanup from the outer callback."
  },
  {
    number: "02",
    question:
      "Write a component that fetches post #1 from JSONPlaceholder on mount and shows its title or an error.",
    answer:
      "Keep three pieces of state (data, loading, error), check res.ok, ignore AbortError, and abort the request in the cleanup. The demo below runs exactly that pattern through useFetch.",
    demo: "post"
  },
  {
    number: "03",
    question: "What is the difference between JSON.parse(text) and response.json()?",
    answer:
      "response.json() reads the response body stream and parses it as JSON; it returns a Promise, so it is awaited. JSON.parse(text) is synchronous and parses a string you already hold in memory. In a fetch workflow, await res.json() is the direct route."
  },
  {
    number: "04",
    question:
      "Your fetch returns HTTP 200 but the data looks wrong. How do you check the status code and content-type programmatically?",
    answer:
      "Read res.status and res.headers.get('content-type'), and check res.ok before parsing. res.ok is true only for 200–299, so a 404 or 500 response still needs to be thrown manually.",
    demo: "status"
  }
];

const CHEATS = [
  ["3-state pattern", "const [data, setData] = useState([])\nconst [loading, setLoading] = useState(true)\nconst [error, setError] = useState(null)"],
  ["GET in useEffect", "useEffect(() => {\n  fetch('/api/x')\n    .then(r => r.json())\n    .then(setData)\n}, [])"],
  ["Check res.ok", "if (!res.ok) throw new Error(`HTTP ${res.status}`)"],
  ["POST JSON", "fetch(url, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(obj)\n})"],
  ["AbortController", "const ctrl = new AbortController()\nfetch(url, { signal: ctrl.signal })\nreturn () => ctrl.abort()"],
  ["Vite env", "VITE_KEY=abc   // .env\nconst key = import.meta.env.VITE_KEY"]
];

function Notes() {
  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Week 14.1 · Lecture notes</span>
          <h1>
            Exercises <em>1–4.</em>
          </h1>
          <p className="lede">
            The four practice questions from the API Integration session, with
            answers and two live demos. Everything here runs in the same app as
            the portfolio.
          </p>
        </div>

        <Link to="/explorer" className="button solid">
          Practice challenge ↗
        </Link>
      </div>

      <div className="exercise-list">
        {EXERCISES.map((exercise) => (
          <article className="exercise-card" key={exercise.number}>
            <span className="exercise-number">Exercise {exercise.number}</span>
            <h2>{exercise.question}</h2>
            <p className="exercise-answer">{exercise.answer}</p>

            {exercise.demo === "post" ? <PostDemo /> : null}
            {exercise.demo === "status" ? <StatusDemo /> : null}
          </article>
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Cheat sheet</span>
            <h2>
              Six lines to <em>remember.</em>
            </h2>
          </div>
          <span className="section-note">
            fetch never throws on 4xx / 5xx
            <br />
            always check res.ok
          </span>
        </div>

        <div className="cheat-grid">
          {CHEATS.map(([title, code]) => (
            <article className="cheat-card" key={title}>
              <h3>{title}</h3>
              <pre>
                <code>{code}</code>
              </pre>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <span className="kicker">What's next</span>
          <h2>
            The challenge builds <em>on this.</em>
          </h2>
          <p className="lede">
            The practice challenge turns the hook into a GitHub repository
            explorer: type any username, fetch its ten newest repositories and
            filter them by language.
          </p>
        </div>

        <aside className="brief-card">
          <span className="kicker">Practice challenge</span>
          <h3>30%</h3>
          <p>
            Username input, loading state, 404 error, repository cards and a
            bonus language filter.
          </p>
          <Link to="/explorer" className="button solid">
            Open the explorer ↗
          </Link>
        </aside>
      </section>
    </section>
  );
}

export default Notes;
