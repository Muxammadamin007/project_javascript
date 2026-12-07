import { Link } from "react-router-dom";
import {
  GITHUB_PROFILE,
  GITHUB_USERNAME,
  PROFILE_URL,
  REPOS_URL
} from "../config";
import useFetch from "../hooks/useFetch";
import { languageLabel } from "../utils/format";

function Home() {
  const profile = useFetch(PROFILE_URL);
  const repos = useFetch(REPOS_URL);

  const repoList = Array.isArray(repos.data) ? repos.data : [];
  const loading = profile.loading || repos.loading;
  const failed = profile.error || repos.error;

  const totalStars = repoList.reduce(
    (total, repo) => total + (repo.stargazers_count || 0),
    0
  );

  const languages = new Set(
    repoList.map((repo) => languageLabel(repo.language))
  );

  const firstRepo = repoList[0]?.name;

  const retry = () => {
    profile.reload();
    repos.reload();
  };

  return (
    <section className="page">
      <div className="hero">
        <div className="hero-copy">
          <span className="kicker">Week 14.1 · API integration</span>
          <h1>
            A portfolio
            <br />
            wired to <em>GitHub.</em>
          </h1>
          <p className="lede">
            This assignment reads repositories, commits and profile data
            straight from the public GitHub REST API. One custom{" "}
            <code>useFetch</code> hook handles loading, errors and cleanup while
            React Router turns URL parameters into real repository pages.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button solid">
              Browse repositories ↗
            </Link>
            <Link to="/about" className="button">
              About me →
            </Link>
          </div>

          <div className="hero-meta">
            <span>React 19</span>
            <span>React Router 7</span>
            <span>Vite</span>
            <span>GitHub REST API</span>
          </div>
        </div>

        <aside className="signal-card" aria-label="Live GitHub profile">
          <div className="signal-head">
            <span>GitHub signal</span>
            <span className="endpoint-status">
              <span className="live-dot" aria-hidden="true" />
              live
            </span>
          </div>

          {profile.data ? (
            <>
              <div className="signal-identity">
                <img
                  className="signal-avatar"
                  src={profile.data.avatar_url}
                  alt={`${profile.data.login} GitHub avatar`}
                  width="56"
                  height="56"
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
              </div>

              <p className="signal-bio">
                {profile.data.bio ||
                  "This GitHub profile has no bio yet. The repositories are the real introduction."}
              </p>

              <div className="signal-stats">
                <div>
                  <strong>{profile.data.public_repos}</strong>
                  <span>repos</span>
                </div>
                <div>
                  <strong>{profile.data.followers}</strong>
                  <span>followers</span>
                </div>
                <div>
                  <strong>{failed ? "—" : totalStars}</strong>
                  <span>stars</span>
                </div>
              </div>
            </>
          ) : (
            <p className="muted-line">
              {profile.error
                ? "The profile request did not finish."
                : "Loading the GitHub profile…"}
            </p>
          )}

          {failed ? (
            <button type="button" className="button" onClick={retry}>
              Try again ↻
            </button>
          ) : null}
        </aside>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">At a glance</span>
            <h2>
              Numbers from <em>the API.</em>
            </h2>
          </div>
          <span className="section-note">
            {loading ? "Fetching live…" : "Fetched live · no mock data"}
          </span>
        </div>

        <div className="glance-grid">
          <article className="glance-cell">
            <strong>{profile.data?.public_repos ?? "—"}</strong>
            <h3>Public repos</h3>
            <p>read from /users/:username</p>
          </article>
          <article className="glance-cell">
            <strong>{profile.data?.followers ?? "—"}</strong>
            <h3>Followers</h3>
            <p>the profile endpoint</p>
          </article>
          <article className="glance-cell">
            <strong>{repos.data ? totalStars : "—"}</strong>
            <h3>Total stars</h3>
            <p>summed across the repo list</p>
          </article>
          <article className="glance-cell">
            <strong>{repos.data ? languages.size : "—"}</strong>
            <h3>Languages</h3>
            <p>distinct values of repo.language</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">The route map</span>
            <h2>
              Three ways into <em>the data.</em>
            </h2>
          </div>
          <span className="section-note">
            Every screen uses the same hook
            <br />
            and the same API conventions.
          </span>
        </div>

        <div className="route-cards">
          <Link to="/projects" className="route-card">
            <span className="route-number">01</span>
            <h3>Projects</h3>
            <p>
              The ten most recently updated repositories, pulled live from the
              GitHub API and filterable by language.
            </p>
            <span className="route-open">Open →</span>
          </Link>

          <Link
            to={firstRepo ? `/projects/${firstRepo}` : "/projects"}
            className="route-card"
          >
            <span className="route-number">02</span>
            <h3>Repo detail</h3>
            <p>
              A data-driven page that reads the repository name from the URL and
              loads its last three commits.
            </p>
            <span className="route-open">Open →</span>
          </Link>

          <Link to="/about" className="route-card">
            <span className="route-number">03</span>
            <h3>About</h3>
            <p>
              The GitHub profile endpoint: avatar, bio, followers and the public
              repository count.
            </p>
            <span className="route-open">Open →</span>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">This week's deliverables</span>
            <h2>
              Three parts, <em>100%.</em>
            </h2>
          </div>
          <span className="section-note">
            Live site 40% · exercises 30%
            <br />
            practice challenge 30%
          </span>
        </div>

        <div className="material-grid">
          <Link to="/projects" className="material-card">
            <span className="material-weight">40%</span>
            <h3>GitHub-powered portfolio</h3>
            <p>
              Projects page with the language filter, detail pages with the last
              three commits, and the profile page.
            </p>
            <span className="material-open">Open the portfolio →</span>
          </Link>

          <Link to="/notes" className="material-card">
            <span className="material-weight">30%</span>
            <h3>Exercises 1–4</h3>
            <p>
              The four API Integration questions answered, with live demos for
              the post fetch and the status / content-type check.
            </p>
            <span className="material-open">Open the exercises →</span>
          </Link>

          <Link to="/explorer" className="material-card">
            <span className="material-weight">30%</span>
            <h3>Practice challenge</h3>
            <p>
              A repository explorer: username input, loading and 404 states,
              repository cards and a language filter.
            </p>
            <span className="material-open">Open the explorer →</span>
          </Link>
        </div>
      </section>

      <section className="section split">
        <div>
          <span className="kicker">Submission</span>
          <h2>
            Built for <em>the brief.</em>
          </h2>
          <p className="lede">
            The production build is served by GitHub Pages at{" "}
            <code>/project_javascript/week14_1/</code>. Source, routes and the
            hook live in <code>week14_1/source/</code>.
          </p>
        </div>

        <aside className="brief-card">
          <span className="kicker">Live account</span>
          <h3>@{GITHUB_USERNAME}</h3>
          <p>
            Repositories, commits, followers and the avatar are refreshed from
            the public API on every uncached load.
          </p>
          <a
            className="button"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub ↗
          </a>
        </aside>
      </section>
    </section>
  );
}

export default Home;
