import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const username = "Amanbig";
const statsPath = resolve("src/data/github-stats.json");
const response = await fetch(`https://api.github.com/users/${username}/repos?type=owner&per_page=100`, {
  headers: {
    Accept: "application/vnd.github+json",
    "User-Agent": "amanbig-portfolio-stats",
  },
});

if (!response.ok) {
  throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
}

const repositories = await response.json();
if (!Array.isArray(repositories)) {
  throw new Error("GitHub API returned an unexpected response.");
}

const ownedRepositories = repositories.filter((repository) => !repository.fork);
const currentStats = await readFile(statsPath, "utf8")
  .then((file) => JSON.parse(file))
  .catch(() => null);
const repositoriesCount = ownedRepositories.length;
const starsCount = ownedRepositories.reduce((total, repository) => total + repository.stargazers_count, 0);
const countsUnchanged =
  currentStats?.repositories === repositoriesCount && currentStats?.stars === starsCount;
const stats = {
  repositories: repositoriesCount,
  stars: starsCount,
  updatedAt: countsUnchanged ? currentStats.updatedAt : new Date().toISOString(),
};

await mkdir(dirname(statsPath), { recursive: true });
await writeFile(statsPath, `${JSON.stringify(stats, null, 2)}\n`);
console.log(
  countsUnchanged
    ? "GitHub statistics are already current."
    : `Updated GitHub stats: ${stats.repositories} repositories, ${stats.stars} stars.`
);
