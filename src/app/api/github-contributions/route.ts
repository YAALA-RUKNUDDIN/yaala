import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  tooltip: string;
}

export interface ContributionWeek {
  days: (ContributionDay | null)[];
}

export interface ContributionsPayload {
  username: string;
  profileUrl: string;
  totalContributions: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  maxDayCount: number;
  weeks: ContributionWeek[];
  months: { label: string; weekIndex: number }[];
  source: 'github-live' | 'fallback-api' | 'cached-snapshot';
  fetchedAt: string;
}

const USERNAME = 'YAALA-RUKNUDDIN';
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseTooltipCount(tip: string | undefined, level: number): number {
  if (!tip) return level === 0 ? 0 : level;
  if (/^No contributions/i.test(tip)) return 0;
  const match = tip.match(/(\d+)\s+contribution/i);
  if (match) return Number(match[1]);
  return level === 0 ? 0 : level;
}

function buildPayloadFromDays(
  rawDays: ContributionDay[],
  totalOverride: number | null,
  source: ContributionsPayload['source']
): ContributionsPayload {
  const sorted = [...rawDays].sort((a, b) => a.date.localeCompare(b.date));

  let sum = 0;
  let activeDays = 0;
  let maxDayCount = 0;
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of sorted) {
    sum += day.count;
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) longestStreak = runningStreak;
      if (day.count > maxDayCount) maxDayCount = day.count;
    } else {
      runningStreak = 0;
    }
  }

  // Current streak: count backwards from the most recent day (allowing today to be 0 if yesterday was active)
  let currentStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    const day = sorted[i];
    if (day.count > 0) {
      currentStreak += 1;
    } else if (i === sorted.length - 1) {
      continue;
    } else {
      break;
    }
  }

  // Group into Sunday-to-Saturday weeks
  const weeks: ContributionWeek[] = [];
  if (sorted.length > 0) {
    const firstDate = new Date(`${sorted[0].date}T00:00:00Z`);
    const firstDow = firstDate.getUTCDay(); // 0 = Sun ... 6 = Sat
    let currentWeek: (ContributionDay | null)[] = Array.from({ length: firstDow }, () => null);

    for (const day of sorted) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weeks.push({ days: currentWeek });
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      weeks.push({ days: currentWeek });
    }
  }

  // Compute month labels for the top axis
  const months: { label: string; weekIndex: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstValid = week.days.find((d): d is ContributionDay => d !== null);
    if (!firstValid) return;
    const monthNum = Number(firstValid.date.slice(5, 7)) - 1;
    if (monthNum !== lastMonth && monthNum >= 0 && monthNum < 12) {
      if (months.length === 0 || weekIndex - months[months.length - 1].weekIndex >= 3) {
        months.push({ label: MONTH_NAMES[monthNum], weekIndex });
      }
      lastMonth = monthNum;
    }
  });

  return {
    username: USERNAME,
    profileUrl: `https://github.com/${USERNAME}`,
    totalContributions: totalOverride !== null ? totalOverride : sum,
    activeDays,
    currentStreak,
    longestStreak,
    maxDayCount,
    weeks,
    months,
    source,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchFromGitHubHtml(): Promise<ContributionsPayload> {
  const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
    headers: {
      'User-Agent': 'yaala-portfolio/2.0',
      Accept: 'text/html',
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GitHub contributions HTTP ${res.status}`);
  }

  const html = await res.text();
  const headingMatch = html.match(/([0-9,]+)\s+contributions?\s+in the last year/i);
  const totalOverride = headingMatch ? Number(headingMatch[1].replace(/,/g, '')) : null;

  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  const tips = new Map<string, string>();
  for (const m of html.matchAll(tipRegex)) {
    tips.set(m[1], m[2].trim());
  }

  const tdRegex = /<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(tdRegex)) {
    const tag = m[0];
    const date = m[1];
    const levelMatch = tag.match(/data-level="(\d)"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    const rawLevel = levelMatch ? Number(levelMatch[1]) : 0;
    const level = Math.max(0, Math.min(4, rawLevel)) as 0 | 1 | 2 | 3 | 4;
    const tip = idMatch ? tips.get(idMatch[1]) : undefined;
    const count = parseTooltipCount(tip, level);

    days.push({
      date,
      count,
      level,
      tooltip: tip || `${count} contribution${count === 1 ? '' : 's'} on ${date}`,
    });
  }

  if (days.length < 30) {
    throw new Error('Parsed fewer than 30 days from GitHub HTML');
  }

  return buildPayloadFromDays(days, totalOverride, 'github-live');
}

async function fetchFromFallbackApi(): Promise<ContributionsPayload> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Fallback API HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    total?: { lastYear?: number };
    contributions?: { date: string; count: number; level: number }[];
  };

  const days: ContributionDay[] = (data.contributions ?? []).map((item) => {
    const level = Math.max(0, Math.min(4, item.level)) as 0 | 1 | 2 | 3 | 4;
    return {
      date: item.date,
      count: item.count,
      level,
      tooltip:
        item.count === 0
          ? `No contributions on ${item.date}`
          : `${item.count} contribution${item.count === 1 ? '' : 's'} on ${item.date}`,
    };
  });

  if (days.length < 30) {
    throw new Error('Fallback API returned insufficient data');
  }

  return buildPayloadFromDays(days, data.total?.lastYear ?? null, 'fallback-api');
}

export async function GET() {
  try {
    const payload = await fetchFromGitHubHtml();
    return NextResponse.json(payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
      },
    });
  } catch (primaryErr) {
    console.warn('[api/github-contributions] Primary GitHub fetch failed:', primaryErr);
    try {
      const fallback = await fetchFromFallbackApi();
      return NextResponse.json(fallback, {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
        },
      });
    } catch (fallbackErr) {
      console.error('[api/github-contributions] Both fetches failed:', fallbackErr);
      return NextResponse.json(
        {
          error: 'Unable to load GitHub contributions right now.',
          username: USERNAME,
          profileUrl: `https://github.com/${USERNAME}`,
        },
        { status: 502 }
      );
    }
  }
}
