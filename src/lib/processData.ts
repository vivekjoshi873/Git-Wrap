import {
  GitHubApiResponse,
  WrappedStats,
  GitHubRepo,
  GitHubEvent,
} from "./types";

export function processGitHubData(data: GitHubApiResponse): WrappedStats {
  const { profile, repos, events, totalCommits } = data;

  // Total Stars & Forks
  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0,
  );
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  // Language Stats
  const languageCounts: Record<string, number> = {};
  repos.forEach((repo) => {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  const sortedLanguages = Object.entries(languageCounts)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / repos.length) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const topLanguage = sortedLanguages[0]?.language || "None";
  const languageBreakdown = sortedLanguages.slice(0, 5);

  // Streak Logic
  const pushEvents = events.filter((e) => e.type === "PushEvent");
  const dates = [
    ...new Set(pushEvents.map((e) => e.created_at.split("T")[0])),
  ].sort();

  let longestStreak = 0;
  let currentStreak = 0;
  let lastDate: Date | null = null;

  dates.forEach((dateStr) => {
    const currentDate = new Date(dateStr);
    if (lastDate) {
      const diff =
        (currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        currentStreak++;
      } else {
        currentStreak = 1;
      }
    } else {
      currentStreak = 1;
    }
    lastDate = currentDate;
    longestStreak = Math.max(longestStreak, currentStreak);
  });

  // Busiest Day
  const dayCounts: Record<string, number> = {
    Sunday: 0,
    Monday: 0,
    Tuesday: 0,
    Wednesday: 0,
    Thursday: 0,
    Friday: 0,
    Saturday: 0,
  };
  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  pushEvents.forEach((e) => {
    const day = new Date(e.created_at).getDay();
    dayCounts[weekdays[day]]++;
  });

  const busiestDay = Object.entries(dayCounts).reduce((a, b) =>
    a[1] > b[1] ? a : b,
  )[0];

  // Busiest Hour
  const hourCounts: Record<number, number> = {};
  pushEvents.forEach((e) => {
    const hour = new Date(e.created_at).getHours();
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });

  const busiestHour =
    Object.entries(hourCounts).length > 0
      ? Number(
          Object.entries(hourCounts).reduce((a, b) => (a[1] > b[1] ? a : b))[0],
        )
      : 0;

  // Top Repo
  const sortedRepos = [...repos].sort(
    (a, b) => b.stargazers_count - a.stargazers_count,
  );
  const topRepoData = sortedRepos[0];
  const topRepo = {
    name: topRepoData?.name || "None",
    stars: topRepoData?.stargazers_count || 0,
    forks: topRepoData?.forks_count || 0,
    description: topRepoData?.description || "No description",
    url: topRepoData?.html_url || "",
    language: topRepoData?.language || "Misc",
  };

  // Misc Stats
  const accountAge = Math.floor(
    (new Date().getTime() - new Date(profile.created_at).getTime()) /
      (1000 * 60 * 60 * 24 * 365),
  );
  const totalLinesEstimate =
    repos.reduce((sum, repo) => sum + repo.size, 0) * 30;

  return {
    username: profile.login,
    name: profile.name || profile.login,
    avatarUrl: profile.avatar_url,
    totalCommits,
    totalStars,
    totalRepos: profile.public_repos,
    totalForks,
    topLanguage,
    languageBreakdown,
    longestStreak,
    busiestDay,
    busiestHour,
    topRepo,
    accountAge,
    followers: profile.followers,
    totalLinesEstimate,
  };
}
