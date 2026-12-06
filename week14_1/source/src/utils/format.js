const LANGUAGE_CLASSES = {
  JavaScript: "lang-js",
  HTML: "lang-html",
  CSS: "lang-css",
  TypeScript: "lang-ts",
  Python: "lang-py"
};

export function languageClass(language) {
  return LANGUAGE_CLASSES[language] || "lang-other";
}

export function languageLabel(language) {
  return language || "Other";
}

export function displayDescription(text) {
  return text?.trim() || "No description on GitHub yet — open the repository to explore it.";
}

export function formatDate(value) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}

export function timeAgo(value) {
  if (!value) return "unknown";

  const seconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(value).getTime()) / 1000)
  );

  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60]
  ];

  for (const [unit, size] of units) {
    const amount = Math.floor(seconds / size);
    if (amount >= 1) {
      return `${amount} ${unit}${amount === 1 ? "" : "s"} ago`;
    }
  }

  return "just now";
}

export function shortSha(sha) {
  return sha ? sha.slice(0, 7) : "unknown";
}

export function firstLine(message) {
  return (message || "").split("\n")[0] || "No commit message";
}
