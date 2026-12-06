import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/FetchState";
import { commitsUrl, repoUrl } from "../config";
import useFetch from "../hooks/useFetch";
import {
  displayDescription,
  firstLine,
  formatDate,
  languageLabel,
  shortSha,
  timeAgo
} from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function ProjectDetail() {
  const { name } = useParams();
  const navigate = useNavigate();

  const repo = useFetch(repoUrl(name));
  const commits = useFetch(commitsUrl(name));

  useEffect(() => {
    if (repo.data?.name) {
      document.title = `${repo.data.name} · Week 14.1 · GitHub API`;
    }
  }, [repo.data]);

  if (repo.loading) {
    return (
      <section className="page">
        <Link to="/projects" className="back-link">
          ← All repositories
        </Link>
        <LoadingState label={`Loading ${name} from GitHub…`} />
      </section>
    );
  }

  if (repo.error) {
    return (
      <section className="page">
        <Link to="/projects" className="back-link">
          ← All repositories
        </Link>
        <ErrorState
          error={repo.error}
          onRetry={repo.reload}
          title={`Could not load “${name}”.`}
        />
        <Link to="/projects" className="button detail-fallback">
          ← Back to the repository list
        </Link>
      </section>
    );
  }

  if (!repo.data) return null;

  const info = repo.data;
  const commitList = Array.isArray(commits.data) ? commits.data : [];

  const facts = [
    ["Language", languageLabel(info.language)],
    ["Stars", info.stargazers_count],
    ["Forks", info.forks_count],
    ["Watchers", info.watchers_count],
    ["Open issues", info.open_issues_count],
    ["Default branch", info.default_branch],
    ["Created", formatDate(info.created_at)],
    ["Last push", timeAgo(info.pushed_at)]
  ];

  return (
    <section className="page detail-page">
      <div className="detail-top">
        <button
          type="button"
          className="back-link"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
        <Link to="/projects" className="back-link">
          All repositories ↗
        </Link>
      </div>

      <div className="detail-head">
        <div>
          <span className="kicker">
            Repository · {languageLabel(info.language)} ·{" "}
            {info.visibility || "public"}
          </span>
          <h1>
            {info.name}
            <em>.</em>
          </h1>
          <p className="lede">{displayDescription(info.description)}</p>

          <div className="detail-links">
            <a
              className="button solid"
              href={info.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open on GitHub ↗
            </a>
          </div>
        </div>

        <aside className="repo-id-card" aria-label="Repository ID">
          <span>Repo ID</span>
          <strong>{info.id}</strong>
        </aside>
      </div>

      <div className="detail-grid">
        <article>
          <h2 className="block-title">
            Recent commits<em>.</em>
          </h2>
          <p className="commits-caption">
            The last three commits, fetched from{" "}
            <code>
              /repos/{info.full_name}/commits?per_page=3
            </code>
            .
          </p>

          {commits.loading ? (
            <p className="muted-line">Loading commits…</p>
          ) : null}

          {commits.error && !commits.loading ? (
            <p className="muted-line">
              The commit list did not load.{" "}
              <button
                type="button"
                className="inline-retry"
                onClick={commits.reload}
              >
                Retry ↻
              </button>
            </p>
          ) : null}

          {!commits.loading && !commits.error && commitList.length === 0 ? (
            <p className="muted-line">This repository has no commits yet.</p>
          ) : null}

          {commitList.length ? (
            <ol className="commit-list">
              {commitList.map((commit, index) => (
                <li className="commit-row" key={commit.sha}>
                  <span className="commit-number">{pad(index + 1)}</span>
                  <div>
                    <a
                      className="commit-message"
                      href={commit.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {firstLine(commit.commit?.message)}
                    </a>
                    <span className="commit-meta">
                      <span className="commit-sha">{shortSha(commit.sha)}</span>
                      <span>
                        {commit.author?.login ||
                          commit.commit?.author?.name ||
                          "Unknown author"}
                      </span>
                      <span>{formatDate(commit.commit?.author?.date)}</span>
                    </span>
                  </div>
                  <span className="commit-arrow" aria-hidden="true">
                    ↗
                  </span>
                </li>
              ))}
            </ol>
          ) : null}

          <Link to="/projects" className="button detail-fallback">
            ← All projects
          </Link>
        </article>

        <aside className="side-panel">
          <span className="kicker">Repository facts</span>
          <div className="fact-list">
            {facts.map(([label, value]) => (
              <div className="fact-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <div className="side-note">
            <span className="kicker">Endpoints</span>
            <code>/repos/{info.full_name}</code>
            <code>/repos/{info.full_name}/commits?per_page=3</code>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ProjectDetail;
