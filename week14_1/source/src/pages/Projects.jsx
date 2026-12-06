import { useMemo, useState } from "react";
import RepoCard from "../components/RepoCard";
import { ErrorState, LoadingState } from "../components/FetchState";
import { GITHUB_USERNAME, LANGUAGE_ORDER, REPOS_URL } from "../config";
import useFetch from "../hooks/useFetch";
import { languageLabel } from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function Projects() {
  const { data: repoData, loading, error, reload } = useFetch(REPOS_URL);
  const [filter, setFilter] = useState("All");

  const repos = Array.isArray(repoData) ? repoData : [];

  const languages = useMemo(() => {
    const counts = new Map();

    repos.forEach((repo) => {
      const language = languageLabel(repo.language);
      counts.set(language, (counts.get(language) || 0) + 1);
    });

    return Array.from(counts.keys()).sort((a, b) => {
      const aIndex = LANGUAGE_ORDER.indexOf(a);
      const bIndex = LANGUAGE_ORDER.indexOf(b);

      if (aIndex !== -1 || bIndex !== -1) {
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      }

      return counts.get(b) - counts.get(a) || a.localeCompare(b);
    });
  }, [repos]);

  const countFor = (language) =>
    language === "All"
      ? repos.length
      : repos.filter((repo) => languageLabel(repo.language) === language)
          .length;

  const visible =
    filter === "All"
      ? repos
      : repos.filter((repo) => languageLabel(repo.language) === filter);

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Task 02 · Repositories</span>
          <h1>
            Repositories<em>.</em>
          </h1>
          <p className="lede">
            The ten most recently updated public repositories on{" "}
            <strong>@{GITHUB_USERNAME}</strong>. Choose a language and the list
            is filtered with <code>useState</code> + <code>.filter()</code>.
          </p>
        </div>

        <a
          className="button endpoint-button"
          href={REPOS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Raw API response ↗
        </a>
      </div>

      {loading ? <LoadingState label="Loading repositories from GitHub…" /> : null}

      {error && !loading ? (
        <ErrorState
          error={error}
          onRetry={reload}
          title="The repository list did not load."
        />
      ) : null}

      {!loading && !error ? (
        <>
          <div
            className="filter-row"
            role="group"
            aria-label="Filter repositories by language"
          >
            {["All", ...languages].map((language) => (
              <button
                key={language}
                type="button"
                className={`filter-button${
                  filter === language ? " is-active" : ""
                }`}
                aria-pressed={filter === language}
                onClick={() => setFilter(language)}
              >
                {language}
                <span className="filter-count">{pad(countFor(language))}</span>
              </button>
            ))}
          </div>

          <div className="results-row">
            <p>
              Showing <strong>{visible.length}</strong>{" "}
              {visible.length === 1 ? "repository" : "repositories"}
              {filter === "All" ? "" : ` in ${filter}`}
            </p>
            <span>Sorted by last updated</span>
          </div>

          {visible.length ? (
            <div className="repo-grid">
              {visible.map((repo, index) => (
                <RepoCard key={repo.id} repo={repo} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-panel">
              <span className="state-kicker">No signal</span>
              <h2>No {filter} repositories in this list.</h2>
              <p>
                The API returned ten repositories and none of them use that
                language. Show everything instead.
              </p>
              <button
                type="button"
                className="button"
                onClick={() => setFilter("All")}
              >
                Show all repositories ↗
              </button>
            </div>
          )}

          <p className="api-footnote">
            GET <code>users/{GITHUB_USERNAME}/repos?sort=updated&amp;per_page=10</code>{" "}
            · responses cached for five minutes
          </p>
        </>
      ) : null}
    </section>
  );
}

export default Projects;
