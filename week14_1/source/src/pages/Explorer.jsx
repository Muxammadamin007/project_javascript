import { useState } from "react";
import { Link } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/FetchState";
import {
  GITHUB_USERNAME,
  profileUrlFor,
  reposUrlFor
} from "../config";
import useFetch from "../hooks/useFetch";
import {
  displayDescription,
  languageClass,
  languageLabel,
  timeAgo
} from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function Explorer() {
  const [input, setInput] = useState(GITHUB_USERNAME);
  const [query, setQuery] = useState(GITHUB_USERNAME);
  const [language, setLanguage] = useState("All");

  const repos = useFetch(reposUrlFor(query));
  const profile = useFetch(profileUrlFor(query));

  const repoList = Array.isArray(repos.data) ? repos.data : [];

  const languages = Array.from(
    new Set(repoList.map((repo) => languageLabel(repo.language)))
  ).sort((a, b) => a.localeCompare(b));

  const visible =
    language === "All"
      ? repoList
      : repoList.filter((repo) => languageLabel(repo.language) === language);

  const notFound = repos.error?.status === 404 || profile.error?.status === 404;

  const submit = (event) => {
    event.preventDefault();
    const next = input.trim();

    if (!next) return;

    setLanguage("All");
    setQuery(next);
  };

  const retry = () => {
    repos.reload();
    profile.reload();
  };

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Week 14.1 · Practice challenge</span>
          <h1>
            Repository <em>explorer.</em>
          </h1>
          <p className="lede">
            Type any GitHub username. The app fetches that account's ten newest
            repositories, shows a loading state, reports invalid users with a
            404 message and lets you filter by language.
          </p>
        </div>

        <Link to="/notes" className="button">
          Exercises 1–4 ↗
        </Link>
      </div>

      <form className="explorer-form" onSubmit={submit}>
        <label htmlFor="gh-user">GitHub username</label>
        <div className="explorer-controls">
          <input
            id="gh-user"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="e.g. Muxammadamin007"
            autoComplete="off"
            spellCheck="false"
          />
          <button type="submit" className="button solid">
            Fetch repositories ↗
          </button>
        </div>
        <p className="explorer-hint">
          GET{" "}
          <code>
            /users/{query}/repos?per_page=10&amp;sort=updated
          </code>
        </p>
      </form>

      {profile.data ? (
        <div className="explorer-profile">
          <img
            src={profile.data.avatar_url}
            alt={`${profile.data.login} GitHub avatar`}
            width="44"
            height="44"
          />
          <div>
            <strong>{profile.data.name || profile.data.login}</strong>
            <a
              href={profile.data.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{profile.data.login} ↗
            </a>
          </div>
          <span className="explorer-count">
            {profile.data.public_repos} public repos ·{" "}
            {profile.data.followers} followers
          </span>
        </div>
      ) : null}

      {repos.loading ? (
        <LoadingState label={`Loading repositories for ${query}…`} />
      ) : null}

      {notFound && !repos.loading ? (
        <div className="empty-panel is-error">
          <span className="state-kicker">404 · Not found</span>
          <h2>GitHub has no user “{query}”.</h2>
          <p>
            Check the spelling and try again. The app treats the 404 from{" "}
            <code>/users/{query}</code> as a normal error state.
          </p>
          <button type="button" className="button" onClick={retry}>
            Try again ↻
          </button>
        </div>
      ) : null}

      {repos.error && !notFound && !repos.loading ? (
        <ErrorState
          error={repos.error}
          onRetry={retry}
          title="The repository list did not load."
        />
      ) : null}

      {!repos.loading && !repos.error ? (
        <>
          <div className="explorer-bar">
            <p>
              Showing <strong>{visible.length}</strong>{" "}
              {visible.length === 1 ? "repository" : "repositories"}
            </p>

            <div className="explorer-filter">
              <label htmlFor="lang-filter">Language</label>
              <select
                id="lang-filter"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="All">All languages</option>
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {visible.length ? (
            <div className="repo-grid">
              {visible.map((repo, index) => (
                <a
                  className="repo-card explorer-card"
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="repo-top">
                    <span className="repo-index">{pad(index + 1)}</span>
                    <span
                      className={`lang-badge ${languageClass(repo.language)}`}
                    >
                      {languageLabel(repo.language)}
                    </span>
                  </div>

                  <h3>{repo.name}</h3>
                  <p className="repo-desc">
                    {displayDescription(repo.description)}
                  </p>

                  <div className="repo-meta">
                    <span>
                      <strong>{repo.stargazers_count}</strong> stars
                    </span>
                    <span>
                      <strong>{repo.forks_count}</strong> forks
                    </span>
                    <span>updated {timeAgo(repo.updated_at)}</span>
                  </div>

                  <span className="repo-open">Open on GitHub ↗</span>
                </a>
              ))}
            </div>
          ) : (
            <div className="empty-panel">
              <span className="state-kicker">No signal</span>
              <h2>No {language} repositories for this user.</h2>
              <p>Pick another language or show everything.</p>
              <button
                type="button"
                className="button"
                onClick={() => setLanguage("All")}
              >
                Show all languages ↗
              </button>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}

export default Explorer;
