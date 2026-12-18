import { LeetCodeActivityData, activityConfig } from '@/data/activity';

/**
 * Service to fetch verified LeetCode profile metrics using official GraphQL
 */
export async function fetchLeetCodeActivity(username: string = 'saiiii_09'): Promise<LeetCodeActivityData> {
  const fallback = activityConfig.leetcode.fallbackData;

  const query = `
    query getUserActivity($username: String!) {
      matchedUser(username: $username) {
        username
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        profile {
          ranking
        }
        userCalendar {
          streak
          totalActiveDays
        }
      }
    }
  `;

  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'portfolio-leetcode-tracker',
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return fallback;
    }

    const json = await res.json();
    const user = json?.data?.matchedUser;

    if (!user) {
      return fallback;
    }

    const acStats = user.submitStats?.acSubmissionNum || [];
    let totalSolved = fallback.totalSolved;
    let easy = fallback.breakdown.easy;
    let medium = fallback.breakdown.medium;
    let hard = fallback.breakdown.hard;

    for (const stat of acStats) {
      if (stat.difficulty === 'All') totalSolved = stat.count;
      if (stat.difficulty === 'Easy') easy = stat.count;
      if (stat.difficulty === 'Medium') medium = stat.count;
      if (stat.difficulty === 'Hard') hard = stat.count;
    }

    const ranking = user.profile?.ranking ?? fallback.ranking;
    const streak = user.userCalendar?.streak ?? fallback.streak;
    const totalActiveDays = user.userCalendar?.totalActiveDays ?? fallback.totalActiveDays;

    return {
      username: user.username || username,
      profileUrl: `https://leetcode.com/u/${username}/`,
      totalSolved,
      ranking,
      breakdown: {
        easy,
        medium,
        hard,
      },
      streak,
      totalActiveDays,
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
