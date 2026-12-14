'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { GitHubIcon } from './Icons';
import { SOCIAL_LINKS } from '@/data/projects';
import { ArrowUpRight, Flame, CalendarDays, GitCommitHorizontal } from 'lucide-react';
import type {
  ContributionDay,
  ContributionsPayload,
} from '@/app/api/github-contributions/route';

const GITHUB_GREEN_LEVELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: '#1D1B19',
  1: '#0E4429',
  2: '#006D32',
  3: '#26A641',
  4: '#39D353',
};

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function GitHubActivitySection() {
  const [data, setData] = useState<ContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/github-contributions')
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as ContributionsPayload;
      })
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to load live GitHub contribution graph right now.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cellSize = 13;
  const gap = 3.5;

  return (
    <section
      id="github"
      className="py-20 sm:py-24 md:py-32 bg-[#F8F5EE] border-b border-black/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <SectionHeading
          number="04"
          category="OPEN-SOURCE ACTIVITY"
          title="GITHUB COMMITS"
          subtitle="Live contribution cadence pulled directly from @YAALA-RUKNUDDIN — shipping code, security tools, and web products consistently."
          theme="light"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#121110] text-[#F8F5EE] border border-black/15 shadow-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden"
        >
          {/* Subtle top bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#F8F5EE]">
                <GitHubIcon className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-white">
                    @YAALA-RUKNUDDIN
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE FEED
                  </span>
                </div>
                <p className="font-mono text-xs text-[#A8A29E] mt-0.5">
                  {data
                    ? `${data.totalContributions.toLocaleString()} contributions in the last 12 months`
                    : loading
                    ? 'Fetching live contribution history...'
                    : 'GitHub contribution activity'}
                </p>
              </div>
            </div>

            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8F5EE] text-[#121110] hover:bg-[var(--accent-light)] transition-colors font-mono text-xs uppercase tracking-wider font-semibold self-start sm:self-auto"
            >
              <span>VIEW GITHUB PROFILE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 3 Compact Metrics */}
          {data && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 my-6">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#A8A29E]">
                    YEARLY COMMITS
                  </div>
                  <div className="font-display font-black text-2xl sm:text-3xl text-white mt-1 tabular-nums">
                    {data.totalContributions.toLocaleString()}
                  </div>
                </div>
                <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <GitCommitHorizontal className="w-5 h-5" />
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#A8A29E]">
                    ACTIVE DAYS
                  </div>
                  <div className="font-display font-black text-2xl sm:text-3xl text-white mt-1 tabular-nums">
                    {data.activeDays}
                  </div>
                </div>
                <span className="p-2.5 rounded-xl bg-white/5 text-[var(--accent-light)]">
                  <CalendarDays className="w-5 h-5" />
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#A8A29E]">
                    LONGEST STREAK
                  </div>
                  <div className="font-display font-black text-2xl sm:text-3xl text-white mt-1 tabular-nums">
                    {data.longestStreak} DAYS
                  </div>
                </div>
                <span className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <Flame className="w-5 h-5" />
                </span>
              </div>
            </div>
          )}

          {/* Green Boxes Contribution Grid */}
          <div className="rounded-2xl bg-[#0B0A09] border border-white/10 p-4 sm:p-6">
            {loading && (
              <div className="py-10 text-center font-mono text-xs text-[#A8A29E]">
                Loading live GitHub contribution calendar...
              </div>
            )}

            {!loading && (error || !data) && (
              <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#A8A29E]">
                <span>{error || 'Contribution calendar unavailable.'}</span>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent-light)] hover:underline"
                >
                  Open github.com/YAALA-RUKNUDDIN →
                </a>
              </div>
            )}

            {!loading && data && (
              <>
                <div
                  ref={(el) => {
                    if (el) el.scrollLeft = el.scrollWidth;
                  }}
                  className="overflow-x-auto pb-2"
                >
                  <div className="inline-block min-w-max mx-auto">
                    {/* Month Labels */}
                    <div className="relative h-5 pl-9 mb-1 font-mono text-[11px] text-[#87827B]">
                      {data.months.map((m) => (
                        <span
                          key={`${m.label}-${m.weekIndex}`}
                          className="absolute"
                          style={{ left: `${36 + m.weekIndex * (cellSize + gap)}px` }}
                        >
                          {m.label}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      {/* Weekday Labels */}
                      <div
                        className="flex flex-col justify-between font-mono text-[10px] text-[#87827B] pr-1 select-none"
                        style={{ height: `${7 * cellSize + 6 * gap}px` }}
                      >
                        <span className="opacity-0">Sun</span>
                        <span>Mon</span>
                        <span className="opacity-0">Tue</span>
                        <span>Wed</span>
                        <span className="opacity-0">Thu</span>
                        <span>Fri</span>
                        <span className="opacity-0">Sat</span>
                      </div>

                      {/* 53-Week Green Squares Matrix */}
                      <div
                        className="flex"
                        style={{ gap: `${gap}px` }}
                        role="grid"
                        aria-label="GitHub contributions calendar for YAALA-RUKNUDDIN"
                      >
                        {data.weeks.map((week, wIdx) => (
                          <div
                            key={wIdx}
                            className="flex flex-col"
                            style={{ gap: `${gap}px` }}
                          >
                            {week.days.map((day, dIdx) =>
                              day ? (
                                <button
                                  key={day.date}
                                  type="button"
                                  onMouseEnter={() => setHoveredDay(day)}
                                  onFocus={() => setHoveredDay(day)}
                                  onMouseLeave={() => setHoveredDay(null)}
                                  title={day.tooltip}
                                  aria-label={day.tooltip}
                                  className="rounded-[3px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-white/70 focus:outline-none focus:ring-1 focus:ring-white cursor-pointer"
                                  style={{
                                    width: `${cellSize}px`,
                                    height: `${cellSize}px`,
                                    backgroundColor: GITHUB_GREEN_LEVELS[day.level],
                                    border:
                                      day.level === 0
                                        ? '1px solid rgba(255,255,255,0.04)'
                                        : '1px solid rgba(255,255,255,0.08)',
                                  }}
                                />
                              ) : (
                                <span
                                  key={`pad-${wIdx}-${dIdx}`}
                                  style={{
                                    width: `${cellSize}px`,
                                    height: `${cellSize}px`,
                                  }}
                                />
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Readout + GitHub Green Legend */}
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-[#A8A29E]">
                  <span>
                    {hoveredDay ? (
                      <>
                        <strong className="text-white font-semibold">
                          {hoveredDay.count}{' '}
                          {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                        </strong>{' '}
                        on {formatDate(hoveredDay.date)}
                      </>
                    ) : (
                      'Hover any square to inspect exact date & commit count'
                    )}
                  </span>

                  <div className="flex items-center gap-1.5 select-none">
                    <span className="text-[11px] mr-1">Less</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <span
                        key={lvl}
                        className="w-3 h-3 rounded-[2.5px] inline-block"
                        style={{
                          backgroundColor: GITHUB_GREEN_LEVELS[lvl],
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                    ))}
                    <span className="text-[11px] ml-1">More</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
