import { GitHubActivityData, GitHubContributionDay, GitHubRepoSummary, activityConfig } from '@/data/activity';

/**
 * Service to fetch public GitHub metrics and contribution telemetry
 */
export async function fetchGitHubActivity(username: string = 'Saiiii0906'): Promise<GitHubActivityData> {
  const fallback = activityConfig.github.fallbackData;

  try {
    // 1. Fetch User Profile
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
        'User-Agent': 'portfolio-activity-tracker',
      },
      next: { revalidate: 3600 },
    });

    if (!userRes.ok) {
      return fallback;
    }

    const userData = await userRes.json();

    // 2. Fetch Repositories
    let recentRepos: GitHubRepoSummary[] = fallback.recentRepos;
    try {
      const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`, {
        headers: {
          Accept: 'application/vnd.github.v3+json',
          'User-Agent': 'portfolio-activity-tracker',
        },
        next: { revalidate: 3600 },
      });

      if (reposRes.ok) {
        const reposData = await reposRes.json();
        if (Array.isArray(reposData)) {
          recentRepos = reposData.map((r: any) => ({
            name: r.name,
            description: r.description || null,
            language: r.language || null,
            stars: r.stargazers_count ?? 0,
            forks: r.forks_count ?? 0,
            url: r.html_url,
            updatedAt: r.pushed_at || r.updated_at,
          }));
        }
      }
    } catch {
      // Keep fallback recent repos
    }

    // 3. Fetch Contribution Calendar
    let contributions: GitHubContributionDay[] = fallback.contributions;
    let totalContributionsLastYear = fallback.totalContributionsLastYear;
    let activeDaysCount = fallback.activeDaysCount;

    try {
      const contribRes = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
        next: { revalidate: 3600 },
      });

      if (contribRes.ok) {
        const contribData = await contribRes.json();
        if (contribData && Array.isArray(contribData.contributions)) {
          contributions = contribData.contributions.map((c: any) => ({
            date: c.date,
            count: c.count,
            level: c.level,
          }));
          totalContributionsLastYear = contribData.total?.lastYear ?? totalContributionsLastYear;
          activeDaysCount = contributions.filter((d) => d.count > 0).length;
        }
      }
    } catch {
      // Keep fallback contributions
    }

    return {
      username: userData.login || username,
      profileUrl: userData.html_url || `https://github.com/${username}`,
      publicRepos: userData.public_repos ?? fallback.publicRepos,
      followers: userData.followers ?? fallback.followers,
      totalContributionsLastYear,
      activeDaysCount,
      contributions,
      recentRepos,
      status: 'LIVE',
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    return {
      ...fallback,
      status: 'UPDATED',
    };
  }
}
