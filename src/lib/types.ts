export interface GitHubProfile {
  name: string;
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  bio: string;
  location: string;
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  description: string | null;
  html_url: string;
  pushed_at: string;
  size: number;
}

export interface GitHubEvent {
  type: string;
  created_at: string;
  payload: any;
}

export interface WrappedStats {
  username: string;
  name: string;
  avatarUrl: string;
  totalCommits: number;
  totalStars: number;
  totalRepos: number;
  totalForks: number;
  topLanguage: string;
  languageBreakdown: Array<{
    language: string;
    count: number;
    percentage: number;
  }>;
  longestStreak: number;
  busiestDay: string;
  busiestHour: number;
  topRepo: {
    name: string;
    stars: number;
    description: string;
    url: string;
    language: string;
    forks: number;
  };
  accountAge: number;
  followers: number;
  totalLinesEstimate: number;
}

export interface GitHubApiResponse {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  totalCommits: number;
}
