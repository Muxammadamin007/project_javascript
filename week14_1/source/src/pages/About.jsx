import { ErrorState, LoadingState } from "../components/FetchState";
import { PROFILE_URL } from "../config";
import useFetch from "../hooks/useFetch";
import { formatDate } from "../utils/format";

function normalizeUrl(value) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function About() {
  const { data: profile, loading, error, reload } = useFetch(PROFILE_URL);

  if (loading) {
    return (
      <section className="page">
        <span className="kicker">Task 05 · Profile</span>
        <h1>
          The profile<em>.</em>
        </h1>
        <LoadingState label="Loading the GitHub profile…" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <span className="kicker">Task 05 · Profile</span>
        <h1>
          The profile<em>.</em>
        </h1>
        <ErrorState
          error={error}
          onRetry={reload}
          title="The GitHub profile did not load."
        />
      </section>
    );
  }

  if (!profile) return null;

  const name = (profile.name || profile.login).trim();

  const stats = [
    ["Followers", profile.followers],
    ["Following", profile.following],
    ["Public repos", profile.public_repos],
    ["Public gists", profile.public_gists]
  ];

  const facts = [
    ["Login", `@${profile.login}`],
    ["Location", profile.location || "Not shared"],
    ["Company", profile.company || "Not shared"],
    ["Joined", formatDate(profile.created_at)],
    [
      "Twitter",
      profile.twitter_username ? `@${profile.twitter_username}` : "Not linked"
    ]
  ];

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <span className="kicker">Task 05 · Profile</span>
          <h1>
            The GitHub profile<em>.</em>
          </h1>
          <p className="lede">
            This page calls <code>GET /users/{profile.login}</code> and renders
            the live avatar, bio, follower counts and public repository total.
          </p>
        </div>

        <a
          className="button endpoint-button"
          href={profile.html_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub ↗
        </a>
      </div>

      <article className="profile-card">
        <img
          className="profile-avatar"
          src={profile.avatar_url}
          alt={`${profile.login} GitHub avatar`}
        />

        <div className="profile-body">
          <span className="kicker">
            {profile.hireable ? "Open to work" : "Public GitHub profile"}
          </span>
          <h2>{name}</h2>
          <a
            className="profile-login"
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{profile.login} ↗
          </a>

          <p className="profile-bio">
            {profile.bio ||
              "This GitHub profile has no bio yet. The repositories are the real introduction."}
          </p>

          <div className="profile-stats">
            {stats.map(([label, value]) => (
              <div className="profile-stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="fact-list profile-facts">
            {facts.map(([label, value]) => (
              <div className="fact-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

            {profile.blog ? (
              <div className="fact-row">
                <span>Website</span>
                <a
                  href={normalizeUrl(profile.blog)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.blog} ↗
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </article>

      <p className="api-footnote">
        GET <code>users/{profile.login}</code> · avatar, bio and follower data
        refreshed on every load
      </p>
    </section>
  );
}

export default About;
