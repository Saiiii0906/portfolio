/**
 * Activity Section Configuration & Verified Fallback Data
 * 
 * Typed configuration for Section 05: Engineering Activity.
 * Contains verified fallback baselines and profile configurations for
 * GitHub (Saiiii0906) and LeetCode (saiiii_09).
 */

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: number; // 0 to 4
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalContributionsLastYear: number;
  activeDaysCount: number;
  contributions: GitHubContributionDay[];
  recentRepos: GitHubRepoSummary[];
  status: 'LIVE' | 'UPDATED' | 'DATA UNAVAILABLE';
  lastUpdated?: string;
}

export interface LeetCodeActivityData {
  username: string;
  profileUrl: string;
  totalSolved: number;
  ranking: number | null;
  breakdown: {
    easy: number;
    medium: number;
    hard: number;
  };
  streak: number | null;
  totalActiveDays: number | null;
  status: 'LIVE' | 'UPDATED' | 'DATA UNAVAILABLE';
  lastUpdated?: string;
}

export interface ActivitySectionConfig {
  sectionTag: string;
  heading: string;
  subheading: string;
  github: {
    username: string;
    profileUrl: string;
    fallbackData: GitHubActivityData;
  };
  leetcode: {
    username: string;
    profileUrl: string;
    fallbackData: LeetCodeActivityData;
  };
  systemMeta: {
    trackerId: string;
    protocol: string;
  };
}

export const activityConfig: ActivitySectionConfig = {
  sectionTag: '05 // ACTIVITY',
  heading: 'Proof of practice.',
  subheading:
    'Continuous problem solving, algorithm design, version control, and production code iteration across public engineering platforms.',
  github: {
    username: 'Saiiii0906',
    profileUrl: 'https://github.com/Saiiii0906',
    fallbackData: {
      username: 'Saiiii0906',
      profileUrl: 'https://github.com/Saiiii0906',
      publicRepos: 19,
      followers: 0,
      totalContributionsLastYear: 728,
      activeDaysCount: 114,
      contributions: [],
      recentRepos: [
        {
          name: 'recruiter-system',
          description: 'AI-powered recruiter & candidate evaluation intelligence platform',
          language: 'TypeScript',
          stars: 0,
          forks: 0,
          url: 'https://github.com/Saiiii0906/recruiter-system',
          updatedAt: '2026-08-17T08:14:28Z',
        },
        {
          name: 'road_accident_severity_prediction_and_hotspot_analysis',
          description: 'AI/ML road-safety platform for accident severity prediction & hotspot spatial clustering',
          language: 'Python',
          stars: 0,
          forks: 0,
          url: 'https://github.com/Saiiii0906/road_accident_severity_prediction_and_hotspot_analysis',
          updatedAt: '2026-09-05T23:07:00Z',
        },
        {
          name: 'smart_document_analyzer',
          description: 'Cloud-native OCR and RAG pipeline using AWS Textract, Bedrock, and Lambda',
          language: 'Python',
          stars: 0,
          forks: 0,
          url: 'https://github.com/Saiiii0906/smart_document_analyzer',
          updatedAt: '2025-12-17T17:34:01Z',
        },
        {
          name: 'marketing_automation_workflows',
          description: 'Automated workflow pipelines and webhook integrations for business operations',
          language: 'Python',
          stars: 0,
          forks: 0,
          url: 'https://github.com/Saiiii0906/marketing_automation_workflows',
          updatedAt: '2026-09-30T14:00:37Z',
        },
      ],
      status: 'UPDATED',
      lastUpdated: '2026-09-30T16:28:32Z',
    },
  },
  leetcode: {
    username: 'saiiii_09',
    profileUrl: 'https://leetcode.com/u/saiiii_09/',
    fallbackData: {
      username: 'saiiii_09',
      profileUrl: 'https://leetcode.com/u/saiiii_09/',
      totalSolved: 214,
      ranking: 799057,
      breakdown: {
        easy: 97,
        medium: 99,
        hard: 18,
      },
      streak: 9,
      totalActiveDays: 110,
      status: 'UPDATED',
      lastUpdated: '2026-09-30T16:00:00Z',
    },
  },
  systemMeta: {
    trackerId: 'METRICS // LIVE_TELEMETRY',
    protocol: 'REST_GRAPHQL_SYNC',
  },
};
