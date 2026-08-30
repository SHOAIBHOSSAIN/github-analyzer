import { GitHubRepo, GitHubUser, ProfileScore } from '../types/github';

export function calculateProfileScore(
  user: GitHubUser,
  repos: GitHubRepo[],
): ProfileScore {
  const ownRepos = repos.filter(r => !r.fork && !r.archived);

  // Activity: repos updated in last 6 months
  const sixMonthsAgo = Date.now() - 1000 * 60 * 60 * 24 * 182;
  const recentlyUpdated = ownRepos.filter(
    r => new Date(r.updated_at).getTime() > sixMonthsAgo,
  ).length;
  const activity = Math.min(100, (recentlyUpdated / Math.max(ownRepos.length, 1)) * 100);

  // Diversity: unique languages used
  const languages = new Set(ownRepos.map(r => r.language).filter(Boolean));
  const diversity = Math.min(100, languages.size * 20);

  // Documentation: repos with a description
  const described = ownRepos.filter(r => r.description && r.description.length > 10).length;
  const documentation = Math.min(100, (described / Math.max(ownRepos.length, 1)) * 100);

  // Engagement: stars + followers, log-scaled so it doesn't dominate
  const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const engagement = Math.min(
    100,
    Math.log2(totalStars + user.followers + 1) * 12,
  );

  const total = Math.round(
    activity * 0.3 + diversity * 0.2 + documentation * 0.25 + engagement * 0.25,
  );

  const label: ProfileScore['label'] =
    total >= 80 ? 'Strong' : total >= 60 ? 'Solid' : total >= 35 ? 'Getting there' : 'Needs work';

  return {
    total,
    breakdown: {
      activity: Math.round(activity),
      diversity: Math.round(diversity),
      documentation: Math.round(documentation),
      engagement: Math.round(engagement),
    },
    label,
  };
}
