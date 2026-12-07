/* ============================================================
   Week 14.1 — GitHub API portfolio
   Account, endpoints and filter order for every request.
   ============================================================ */

export const GITHUB_USERNAME = "Muxammadamin007";

export const GITHUB_API = "https://api.github.com";

export const GITHUB_PROFILE = `https://github.com/${GITHUB_USERNAME}`;

export const PROFILE_URL = `${GITHUB_API}/users/${GITHUB_USERNAME}`;

/* The brief asks for the most recently updated repositories. */
export const REPOS_URL =
  `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`;

export const repoUrl = (name) =>
  `${GITHUB_API}/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

export const commitsUrl = (name) => `${repoUrl(name)}/commits?per_page=3`;

/* Practice challenge: any username, newest ten repositories. */
export const reposUrlFor = (username) =>
  `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated`;

export const profileUrlFor = (username) =>
  `${GITHUB_API}/users/${encodeURIComponent(username)}`;

export const LANGUAGE_ORDER = [
  "JavaScript",
  "HTML",
  "CSS",
  "TypeScript",
  "Python"
];
