import { Link } from "react-router-dom";

const TASKS = [
  {
    number: "01",
    title: "Node.js Server",
    body: "A server built on the http module: welcome route, server time, JSON data, portfolio projects and a 404 fallback. Port comes from dotenv.",
    path: "/node-server",
    tag: "http · fs · dotenv"
  },
  {
    number: "02",
    title: "Student Grade Calculator",
    body: "Reads students.json, averages three scores per student, assigns an A–F grade and writes grades.json. The page also runs the calculation in the browser.",
    path: "/grade-calculator",
    tag: "fs · JSON · reduce"
  },
  {
    number: "03",
    title: "Node.js Practice Exercises",
    body: "Four exercises with answers: sync vs async reads, module.exports vs exports, listing files with sizes, and reading JSON safely.",
    path: "/exercises",
    tag: "fs/promises · path · modules"
  },
  {
    number: "04",
    title: "React Portfolio with Node.js",
    body: "A React portfolio that can load its project list from the Node API, with bundled fallback data when the server is not running.",
    path: "/portfolio",
    tag: "React · fetch · API"
  }
];

function Home() {
  return (
    <section className="page">
      <div className="hero">
        <div className="hero-copy">
          <span className="kicker">Week 14 · Part 2</span>
          <h1>
            Four Node.js
            <br />
            builds for <em>one week.</em>
          </h1>
          <p className="lede">
            Server, file system, JSON and a React front end on top. The deployed
            pages are static, so the server and CLI tasks include their real
            source plus an in-browser preview of the same behaviour.
          </p>

          <div className="hero-actions">
            <Link to="/node-server" className="button solid">
              Open the server ↗
            </Link>
            <Link to="/grade-calculator" className="button">
              Try the calculator →
            </Link>
          </div>

          <div className="hero-meta">
            <span>Node.js</span>
            <span>http module</span>
            <span>fs / JSON</span>
            <span>React</span>
          </div>
        </div>

        <aside className="signal-card" aria-label="Week summary">
          <div className="signal-head">
            <span>Week 14.2</span>
            <span className="endpoint-status">
              <span className="live-dot" aria-hidden="true" />
              4 tasks
            </span>
          </div>

          <div className="week-list">
            {TASKS.map((task) => (
              <div className="week-row" key={task.number}>
                <span className="week-number">{task.number}</span>
                <span>{task.title}</span>
                <span className="week-tag">{task.tag.split(" · ")[0]}</span>
              </div>
            ))}
          </div>

          <p className="signal-bio">
            Everything runs from one React app; the Node.js sources live in{" "}
            <code>week14_2/server/</code>.
          </p>
        </aside>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">The projects</span>
            <h2>
              Pick a <em>task.</em>
            </h2>
          </div>
          <span className="section-note">
            Each card opens its own page
            <br />
            with code and a working demo.
          </span>
        </div>

        <div className="task-grid two">
          {TASKS.map((task) => (
            <Link to={task.path} className="task-card task-link" key={task.number}>
              <span className="task-number">
                {task.number} · {task.tag}
              </span>
              <h3>{task.title}</h3>
              <p>{task.body}</p>
              <span className="task-open">Open ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <span className="kicker">How it runs</span>
          <h2>
            Static pages, <em>real source.</em>
          </h2>
          <p className="lede">
            GitHub Pages only serves files, so the deployed server page previews
            its routes in the browser. The complete Node.js code — server,
            package.json and data files — sits next to the app and runs with{" "}
            <code>npm start</code>.
          </p>
        </div>

        <aside className="brief-card">
          <span className="kicker">Run it locally</span>
          <h3>Two commands</h3>
          <p>
            Start the Node server from <code>week14_2/server/</code>, then open
            the client or hit the API directly.
          </p>
          <pre className="code-block small">
            <code>{`cd week14_2/server\nnpm install\nnpm start`}</code>
          </pre>
        </aside>
      </section>
    </section>
  );
}

export default Home;
