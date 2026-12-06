import { ErrorState, LoadingState } from "../components/FetchState";
import { PROFILE_URL } from "../config";
import useFetch from "../hooks/useFetch";
import { formatDate } from "../utils/format";

function About() {
  const { data: profile, loading, error, reload } = useFetch(PROFILE_URL);

  if (loading) {
    return (
      <section className="page">
        <span className="kicker">GitHub profile</span>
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
        <span className="kicker">GitHub profile</span>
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
          <span className="kicker">GitHub profile</span>
          <h1>
            The GitHub profile<em>.</em>
          </h1>
          <p className="lede">
            Loaded from <code>/users/{profile.login}</code> with the same
            three-state <code>useFetch</code> hook as every other page.
          </p>
        </div>

        <a
          className="button"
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
          <span className="kicker">Developer profile</span>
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
          </div>
        </div>
      </article>

      <aside className="about-note">
        <span className="kicker">No mock data</span>
        <p>
          Everything on this page comes from the public GitHub REST API. If the
          profile changes on GitHub, this page changes on the next uncached
          load.
        </p>
      </aside>
    </section>
  );
}

export default About;
