export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  topics?: string[];
  archived: boolean;
  fork: boolean;
}

export interface ProfileScore {
  total: number; // 0-100
  breakdown: {
    activity: number;
    diversity: number;
    documentation: number;
    engagement: number;
  };
  label: 'Needs work' | 'Getting there' | 'Solid' | 'Strong';
}
