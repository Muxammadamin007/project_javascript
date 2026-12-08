import { useState } from "react";
import {
  ENDPOINTS,
  PROJECTS,
  SERVER_CODE,
  SERVER_ENV,
  SERVER_PACKAGE,
  STUDENTS
} from "../data";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function responseFor(endpoint) {
  if (endpoint.type === "time") {
    const now = new Date();
    return JSON.stringify(
      { iso: now.toISOString(), local: now.toLocaleString("en-GB") },
      null,
      2
    );
  }

  if (endpoint.type === "students") {
    return JSON.stringify(STUDENTS, null, 2);
  }

  if (endpoint.type === "projects") {
    return JSON.stringify(
      PROJECTS.map(({ title, description, stack }) => ({
        title,
        description,
        stack
      })),
      null,
      2
    );
  }

  return endpoint.body;
}

function NodeServer() {
  const [active, setActive] = useState(ENDPOINTS[1]);

  const is404 = active.type === "error";

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Task 01 · Node.js server</span>
          <h1>
            The http <em>server.</em>
          </h1>
          <p className="lede">
            A server built on the built-in <code>http</code> module. Four routes
            plus a 404 fallback, JSON read from disk with <code>fs</code>, and
            the port loaded from <code>dotenv</code>.
          </p>
        </div>
      </div>

      <div className="panel-grid">
        <div className="route-panel">
          <span className="kicker">Routes</span>
          <div className="route-buttons">
            {ENDPOINTS.map((endpoint) => (
              <button
                key={endpoint.path}
                type="button"
                className={`route-button${
                  active.path === endpoint.path ? " is-active" : ""
                }`}
                onClick={() => setActive(endpoint)}
              >
                <span className="route-path">{endpoint.path}</span>
                <span className="route-title">{endpoint.title}</span>
              </button>
            ))}
          </div>

          <p className="panel-note">
            Static preview: GitHub Pages cannot execute Node. The output below is
            generated in the browser from the same data files the server reads.
          </p>
        </div>

        <div className="terminal">
          <div className="terminal-head">
            <span>GET {active.path}</span>
            <span className={is404 ? "status-warn" : "status-ok"}>
              {is404 ? "404 Not Found" : "200 OK"}
            </span>
          </div>
          <pre className="terminal-body">
            <code>{responseFor(active)}</code>
          </pre>
          <div className="terminal-foot">
            <span>application/json</span>
            <span>localhost:3000</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Endpoints</span>
            <h2>
              Five paths<em>.</em>
            </h2>
          </div>
          <span className="section-note">
            Unknown routes still return a
            <br />
            JSON 404 instead of crashing.
          </span>
        </div>

        <div className="endpoint-table">
          {ENDPOINTS.map((endpoint, index) => (
            <div className="endpoint-line" key={endpoint.path}>
              <span className="endpoint-index">{pad(index + 1)}</span>
              <code>{endpoint.path}</code>
              <span>{endpoint.title}</span>
              <span className={endpoint.type === "error" ? "status-warn" : "status-ok"}>
                {endpoint.type === "error" ? "404" : "200"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Source</span>
            <h2>
              server.js<em>.</em>
            </h2>
          </div>
          <span className="section-note">
            Complete file, copied from
            <br />
            week14_2/server/
          </span>
        </div>

        <pre className="code-block">
          <code>{SERVER_CODE}</code>
        </pre>
      </section>

      <section className="section split">
        <div>
          <span className="kicker">Project files</span>
          <h2>
            What ships with it<em>.</em>
          </h2>
          <div className="stack-list">
            <pre className="code-block small">
              <code>{SERVER_PACKAGE}</code>
            </pre>
            <pre className="code-block small">
              <code>{SERVER_ENV}</code>
            </pre>
          </div>
        </div>

        <aside className="brief-card">
          <span className="kicker">How to run</span>
          <h3>Three steps</h3>
          <p>
            The server folder has its own package.json. dotenv reads the port
            from a local .env file.
          </p>
          <pre className="code-block small">
            <code>{`cd week14_2/server\nnpm install\nnpm start\n\n# http://localhost:3000`}</code>
          </pre>
        </aside>
      </section>
    </section>
  );
}

export default NodeServer;
