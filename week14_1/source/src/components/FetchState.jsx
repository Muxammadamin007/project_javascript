import { formatDate } from "../utils/format";

function describeError(error) {
  if (!error) return "The request did not finish.";

  if (error.status === 404) {
    return "GitHub could not find that resource. It may have been renamed, deleted or made private.";
  }

  if (error.status === 403 || error.status === 429) {
    const reset = error.rateLimitReset
      ? ` The public limit resets around ${formatDate(
          new Date(Number(error.rateLimitReset) * 1000)
        )}.`
      : "";

    return `The unauthenticated GitHub API limit was reached (60 requests per hour per address).${reset}`;
  }

  return error.message || "The request did not finish.";
}

export function LoadingState({ label = "Loading from GitHub…" }) {
  return (
    <div className="state-panel" role="status" aria-live="polite">
      <span className="state-kicker">api.github.com</span>
      <h2>{label}</h2>
      <div className="loader-track" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}

export function ErrorState({ error, onRetry, title = "The request failed." }) {
  return (
    <div className="state-panel is-error" role="alert">
      <span className="state-kicker">Request failed</span>
      <h2>{title}</h2>
      <p>{describeError(error)}</p>
      {onRetry ? (
        <button type="button" className="button" onClick={onRetry}>
          Try again ↻
        </button>
      ) : null}
    </div>
  );
}
