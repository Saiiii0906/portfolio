import { NextResponse } from 'next/server';
import { fetchGitHubActivity } from '@/lib/activity/github';
import { fetchLeetCodeActivity } from '@/lib/activity/leetcode';

export const dynamic = 'force-static';
export const revalidate = 3600; // Cache on server for 1 hour

export async function GET() {
  try {
    const [github, leetcode] = await Promise.all([
      fetchGitHubActivity('Saiiii0906'),
      fetchLeetCodeActivity('saiiii_09'),
    ]);

    return NextResponse.json({
      github,
      leetcode,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to retrieve telemetry' },
      { status: 500 }
    );
  }
}
