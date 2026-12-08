import { useState } from "react";
import { Link } from "react-router-dom";
import { PORTFOLIO, PROJECTS } from "../data";
import useFetch from "../hooks/useFetch";

const API_URL = "http://localhost:3000/api/projects";

function Portfolio() {
  const [apiUrl, setApiUrl] = useState(null);
  const api = useFetch(apiUrl);

  const apiProjects = Array.isArray(api.data) ? api.data : null;
  const projects = apiProjects || PROJECTS;

  return (
    <section className="page">
      <div className="portfolio-hero">
        <div className="portfolio-id">
          <span className="kicker">Task 04 · React portfolio with Node.js</span>
          <h1>
            {PORTFOLIO.name.split(" ")[0]}
            <br />
            {PORTFOLIO.name.split(" ").slice(1).join(" ")}
            <em>.</em>
          </h1>
          <p className="portfolio-role">{PORTFOLIO.role}</p>
          <p className="lede">{PORTFOLIO.intro}</p>

          <div className="hero-actions">
            <a
              href={PORTFOLIO.contact.github}
              className="button solid"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href={PORTFOLIO.contact.email} className="button">
              Email →
            </a>
          </div>

          <div className="hero-meta">
            {PORTFOLIO.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        <aside className="portfolio-card">
          <span className="kicker">Profile</span>
          <div className="portfolio-monogram" aria-hidden="true">
            MK
          </div>
          <div className="fact-list">
            <div className="fact-row">
              <span>Role</span>
              <strong>Frontend developer</strong>
            </div>
            <div className="fact-row">
              <span>Based in</span>
              <strong>{PORTFOLIO.location}</strong>
            </div>
            <div className="fact-row">
              <span>Stack</span>
              <strong>React · Node.js</strong>
            </div>
            <div className="fact-row">
              <span>API</span>
              <strong>/api/projects</strong>
            </div>
          </div>
        </aside>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Selected work</span>
            <h2>
              Projects from the <em>API.</em>
            </h2>
          </div>

          <div className="api-controls">
            <span className={`api-status${apiProjects ? " is-live" : ""}`}>
              {apiProjects
                ? "Loaded from Node API"
                : apiUrl
                  ? "API offline · bundled data"
                  : "Bundled data"}
            </span>
            <button
              type="button"
              className="button"
              onClick={() => setApiUrl(API_URL)}
            >
              Load from Node API ↻
            </button>
          </div>
        </div>

        <div className="portfolio-projects">
          {projects.map((project, index) => (
            <article className="portfolio-project" key={project.title}>
              <span className="task-number">
                {String(index + 1).padStart(2, "0")} · {project.stack.join(" · ")}
              </span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.path ? (
                <Link to={project.path} className="task-open">
                  Open this task →
                </Link>
              ) : (
                <a
                  href={project.link}
                  className="task-open"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open project ↗
                </a>
              )}
            </article>
          ))}
        </div>

        {api.error ? (
          <p className="panel-note">
            The browser could not reach <code>{API_URL}</code> (
            {api.error.message}). Start the Node server from{" "}
            <code>week14_2/server/</code> and press the button again — until
            then the bundled project list is used.
          </p>
        ) : null}
      </section>

      <section className="section split">
        <div>
          <span className="kicker">How the integration works</span>
          <h2>
            One fetch, <em>two sources.</em>
          </h2>
          <p className="lede">
            The client asks the Node server for <code>/api/projects</code>. If
            that request fails, it keeps the bundled list, so the portfolio still
            renders on a static host.
          </p>

          <pre className="code-block small">
            <code>{`const { data, error } = useFetch("/api/projects");

const projects = Array.isArray(data) ? data : bundledProjects;`}</code>
          </pre>
        </div>

        <aside className="brief-card">
          <span className="kicker">Server side</span>
          <h3>projects.json</h3>
          <p>
            The server reads the JSON file with <code>fs</code> and answers with{" "}
            <code>Content-Type: application/json</code>. Same data, one source of
            truth.
          </p>
          <Link to="/node-server" className="button solid">
            Open the server ↗
          </Link>
        </aside>
      </section>
    </section>
  );
}

export default Portfolio;
