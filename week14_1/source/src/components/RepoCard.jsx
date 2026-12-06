import { Link } from "react-router-dom";
import {
  displayDescription,
  languageClass,
  languageLabel,
  timeAgo
} from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function RepoCard({ repo, index }) {
  const topics = Array.isArray(repo.topics) ? repo.topics : [];

  return (
    <article className="repo-card" style={{ animationDelay: `${index * 40}ms` }}>
      <div className="repo-top">
        <span className="repo-index">{pad(index + 1)}</span>
        <span className={`lang-badge ${languageClass(repo.language)}`}>
          {languageLabel(repo.language)}
        </span>
      </div>

      <h3>
        <Link to={`/projects/${repo.name}`}>{repo.name}</Link>
      </h3>

      <p className="repo-desc">{displayDescription(repo.description)}</p>

      {topics.length ? (
        <div className="topics">
          {topics.slice(0, 4).map((topic) => (
            <span className="topic" key={topic}>
              {topic}
            </span>
          ))}
        </div>
      ) : null}

      <div className="repo-meta">
        <span>
          <strong>{repo.stargazers_count}</strong> stars
        </span>
        <span>
          <strong>{repo.forks_count}</strong> forks
        </span>
        <span>updated {timeAgo(repo.updated_at)}</span>
      </div>

      <div className="repo-links">
        <Link to={`/projects/${repo.name}`} className="details-link">
          Details →
        </Link>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
        {repo.homepage ? (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default RepoCard;
