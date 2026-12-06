import { Link } from "react-router-dom";
import { GITHUB_PROFILE, GITHUB_USERNAME, REPOS_URL } from "../config";

const TASKS = [
  {
    number: "01",
    title: "useFetch hook",
    body: "One hook returns data, loading, error and reload. It checks res.ok, skips 204 responses and aborts stale requests."
  },
  {
    number: "02",
    title: "Repository list",
    body: "The projects page reads the ten most recently updated public repositories from the GitHub REST API."
  },
  {
    number: "03",
    title: "Language filter",
    body: "useState stores the selected language and .filter() narrows the array. Every button shows a live count."
  },
  {
    number: "04",
    title: "Repository detail",
    body: "/projects/:name loads the repository metadata and its last three commits, including SHA, author and date."
  },
  {
    number: "05",
    title: "GitHub profile",
    body: "/about reads the public profile and displays the avatar, bio, followers, following and repository count."
  },
  {
    number: "06",
    title: "Pages deployment",
    body: "The production build is served by GitHub Pages at /project_javascript/week14_1/."
  }
];

const ROUTES = [
  ["/", "Assignment brief and checklist"],
  ["/projects", "Repositories with a language filter"],
  ["/projects/:name", "Repository metadata and last three commits"],
  ["/about", "Live GitHub profile"]
];

const ENDPOINTS = [
  ["GET", `/users/${GITHUB_USERNAME}`, "Profile"],
  ["GET", `/users/${GITHUB_USERNAME}/repos`, "Repositories"],
  ["GET", "/repos/:owner/:name", "Repository"],
  ["GET", "/repos/:owner/:name/commits", "Last 3 commits"]
];

function Home() {
  return (
    <section className="page">
      <div className="hero">
        <div className="hero-copy">
          <span className="kicker">Week 14.1 · Assignment</span>
          <h1>
            A portfolio
            <br />
            wired to <em>GitHub.</em>
          </h1>
          <p className="lede">
            This build reads repositories, commits and profile data directly
            from the public GitHub REST API. No mock data and no token — just
            React, React Router and one reusable <code>useFetch</code> hook.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button solid">
              Open the repository list ↗
            </Link>
            <Link to="/about" className="button">
              Load the profile →
            </Link>
          </div>

          <div className="hero-meta">
            <span>React 19</span>
            <span>React Router 7</span>
            <span>Vite</span>
            <span>GitHub REST API</span>
          </div>
        </div>

        <aside className="endpoint-card" aria-label="API endpoints used">
          <div className="endpoint-head">
            <span>api.github.com</span>
            <span className="endpoint-status">
              <span className="live-dot" aria-hidden="true" />
              public
            </span>
          </div>

          {ENDPOINTS.map(([method, path, label]) => (
            <div className="endpoint-row" key={path}>
              <span className="method">{method}</span>
              <span className="path">{path}</span>
              <span className="endpoint-label">{label}</span>
            </div>
          ))}

          <a
            className="endpoint-foot"
            href={REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inspect the raw repository response ↗
          </a>
        </aside>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">What this assignment covers</span>
            <h2>
              Six tasks<em>.</em>
            </h2>
          </div>
          <span className="section-note">
            Every item below is implemented
            <br />
            in this build.
          </span>
        </div>

        <div className="task-grid">
          {TASKS.map((task) => (
            <article className="task-card" key={task.number}>
              <span className="task-number">{task.number}</span>
              <h3>{task.title}</h3>
              <p>{task.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <div className="section-head compact">
            <div>
              <span className="kicker">Routes</span>
              <h2>
                Four screens<em>.</em>
              </h2>
            </div>
          </div>

          <div className="route-list">
            {ROUTES.map(([path, description]) => (
              <div className="route-row" key={path}>
                <code>{path}</code>
                <span>{description}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="brief-card">
          <span className="kicker">Submission</span>
          <h3>GitHub Pages</h3>
          <p>
            The production build is committed under{" "}
            <code>project_javascript/week14_1/</code> and served by GitHub
            Pages. The complete source lives in{" "}
            <code>week14_1/source/</code>.
          </p>
          <a
            className="button"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            View @{GITHUB_USERNAME} on GitHub ↗
          </a>
        </aside>
      </section>
    </section>
  );
}

export default Home;
