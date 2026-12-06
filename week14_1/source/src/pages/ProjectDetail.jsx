import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/FetchState";
import { commitsUrl, repoUrl } from "../config";
import useFetch from "../hooks/useFetch";
import {
  displayDescription,
  firstLine,
  formatDate,
  languageClass,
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
  const topics = Array.isArray(info.topics) ? info.topics : [];

  const facts = [
    ["Repo ID", info.id],
    ["Created", formatDate(info.created_at)],
    ["Last push", timeAgo(info.pushed_at)],
    ["Size", `${info.size} KB`],
    ["Watchers", info.watchers_count],
    ["Visibility", info.visibility || (info.private ? "Private" : "Public")]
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
        </div>

        <div className="detail-links">
          <a
            className="button solid"
            href={info.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open on GitHub ↗
          </a>
          {info.homepage ? (
            <a
              className="button"
              href={info.homepage}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo ↗
            </a>
          ) : null}
        </div>
      </div>

      <div className="meta-grid">
        <div className="meta-cell">
          <span className="meta-key">Language</span>
          <span className="meta-value">
            <span
              className={`lang-dot ${languageClass(info.language)}`}
              aria-hidden="true"
            />
            {languageLabel(info.language)}
          </span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Stars</span>
          <span className="meta-value">{info.stargazers_count}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Forks</span>
          <span className="meta-value">{info.forks_count}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Open issues</span>
          <span className="meta-value">{info.open_issues_count}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Default branch</span>
          <span className="meta-value">{info.default_branch}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Last push</span>
          <span className="meta-value">{timeAgo(info.pushed_at)}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Created</span>
          <span className="meta-value">{formatDate(info.created_at)}</span>
        </div>
        <div className="meta-cell">
          <span className="meta-key">Size</span>
          <span className="meta-value">{info.size} KB</span>
        </div>
      </div>

      <div className="detail-grid">
        <article>
          {topics.length ? (
            <>
              <h2 className="block-title">Topics</h2>
              <div className="topics">
                {topics.map((topic) => (
                  <span className="topic" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
            </>
          ) : null}

          <h2 className="block-title">
            Last three commits<em>.</em>
          </h2>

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
            <span className="kicker">Endpoint</span>
            <code>/repos/{info.full_name}</code>
            <code>/repos/{info.full_name}/commits?per_page=3</code>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ProjectDetail;
