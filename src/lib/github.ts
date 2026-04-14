import { GitHubProfile, GitHubRepo, GitHubEvent } from "./types";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const headers: HeadersInit = {
  Accept: "application/vnd.github.v3+json",
  "User-Agent": "github-wrapped-app",
};

if (GITHUB_TOKEN) {
  headers["Authorization"] = `Bearer ${GITHUB_TOKEN}`;
}

async function githubFetch<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    let response = await fetch(url, {
      headers,
      signal: controller.signal,
      next: { revalidate: 3600 },
    });

    if (response.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      response = await fetch(url, { headers, signal: controller.signal });
    }

    if (!response.ok) {
      throw new Error(`GitHub API failed: ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchUserProfile(
  username: string,
): Promise<GitHubProfile> {
  return githubFetch<GitHubProfile>(`https://api.github.com/users/${username}`);
}

export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  return githubFetch<GitHubRepo[]>(
    `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
  );
}

export async function fetchUserEvents(
  username: string,
): Promise<GitHubEvent[]> {
  return githubFetch<GitHubEvent[]>(
    `https://api.github.com/users/${username}/events/public?per_page=100`,
  );
}

export async function fetchTotalCommits(username: string): Promise<number> {
  const data = await githubFetch<{ total_count: number }>(
    `https://api.github.com/search/commits?q=author:${username}&per_page=1`,
  );
  return data.total_count;
}
