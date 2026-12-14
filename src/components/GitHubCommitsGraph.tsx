'use client';

import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import type { ContributionDay, ContributionsPayload } from '@/app/api/github-contributions/route';
import { PROFILE } from '@/data/portfolio';

// Authentic GitHub Dark Mode chlorophyll green scale
const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: '#161b22',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
};

interface GitHubCommitsGraphProps {
  data: ContributionsPayload | null;
  loading: boolean;
  error: string | null;
  variant?: 'compact' | 'expanded';
  onExpand?: () => void;
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function GitHubCommitsGraph({
  data,
  loading,
  error,
  variant = 'compact',
  onExpand,
}: GitHubCommitsGraphProps) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const isCompact = variant === 'compact';

  const cellSize = isCompact ? 8 : 11;
  const gap = isCompact ? 2.2 : 3;

  if (loading) {
    return (
      <div
        className={`rounded-xl bg-[#0c0e13]/85 border border-white/[0.08] ${
          isCompact ? 'px-3.5 py-2.5' : 'p-5'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[11.5px] text-[#8c95a1] mb-2">
          <span>~/github · loading live commits...</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#26a641] animate-pulse" />
        </div>
        <div
          className="grid gap-[2px] opacity-40"
          style={{
            gridTemplateColumns: 'repeat(52, minmax(0, 1fr))',
          }}
        >
          {Array.from({ length: 52 * 7 }).map((_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[2px] bg-[#161b22]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl bg-[#0c0e13]/85 border border-white/[0.08] px-3.5 py-3 font-mono text-[12px] text-[#8c95a1] flex items-center justify-between">
        <span>~/github · {error || 'unable to load contribution grid'}</span>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e8ebef] hover:underline inline-flex items-center gap-1"
        >
          github <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-[#0c0e13]/88 backdrop-blur-sm border border-white/[0.08] shadow-[0_8px_28px_rgba(0,0,0,0.45)] ${
        isCompact ? 'px-3.5 py-2.5' : 'p-5'
      }`}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 font-mono text-[11.5px] text-[#8c95a1]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.45)]" />
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d4dae2] hover:text-[#e8ebef] transition-colors"
          >
            ~/commits · @{data.username}
          </a>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#8c95a1]">
          <span className="text-[#e8ebef] tabular-nums">
            {data.totalContributions.toLocaleString()} contributions
          </span>
          {isCompact && onExpand && (
            <button
              type="button"
              onClick={onExpand}
              className="inline-flex items-center gap-1 text-[#8c95a1] hover:text-[#e8ebef] transition-colors cursor-pointer"
              aria-label="Expand GitHub contributions view"
            >
              <span>expand</span>
              <Maximize2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Month labels for expanded view */}
      {!isCompact && (
        <div className="overflow-x-auto dark-scroll pb-1">
          <div className="inline-block min-w-max">
            <div className="flex items-center pl-8 mb-1.5 relative h-4 font-mono text-[10.5px] text-[#8c95a1]">
              {data.months.map((m) => (
                <span
                  key={`${m.label}-${m.weekIndex}`}
                  className="absolute"
                  style={{ left: `${32 + m.weekIndex * (cellSize + gap)}px` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              {/* Day of week labels */}
              <div
                className="flex flex-col justify-between font-mono text-[10px] text-[#8c95a1] py-0.5 pr-1 select-none"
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

              {/* Contribution grid */}
              <div
                className="flex"
                style={{ gap: `${gap}px` }}
                role="grid"
                aria-label="GitHub contribution calendar"
              >
                {data.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col" style={{ gap: `${gap}px` }}>
                    {week.days.map((day, dIdx) =>
                      day ? (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHovered(day)}
                          onFocus={() => setHovered(day)}
                          onMouseLeave={() => setHovered(null)}
                          aria-label={day.tooltip}
                          title={day.tooltip}
                          className="rounded-[2.5px] transition-transform duration-100 hover:scale-125 hover:ring-1 hover:ring-white/60 focus:outline-none focus:ring-1 focus:ring-white/80 cursor-pointer"
                          style={{
                            width: `${cellSize}px`,
                            height: `${cellSize}px`,
                            backgroundColor: LEVEL_COLORS[day.level],
                            border:
                              day.level === 0
                                ? '1px solid rgba(255,255,255,0.035)'
                                : '1px solid rgba(255,255,255,0.06)',
                          }}
                        />
                      ) : (
                        <span
                          key={`empty-${wIdx}-${dIdx}`}
                          style={{ width: `${cellSize}px`, height: `${cellSize}px` }}
                        />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compact inline heatmap fitted cleanly into the 560px intro column */}
      {isCompact && (
        <div
          ref={(el) => {
            if (el) el.scrollLeft = el.scrollWidth;
          }}
          className="overflow-x-auto dark-scroll pb-0.5"
        >
          <div
            className="flex min-w-max"
            style={{ gap: `${gap}px` }}
            role="grid"
            aria-label="GitHub contribution heatmap"
          >
            {data.weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col" style={{ gap: `${gap}px` }}>
                {week.days.map((day, dIdx) =>
                  day ? (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHovered(day)}
                      onFocus={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      aria-label={day.tooltip}
                      title={day.tooltip}
                      className="rounded-[2px] transition-transform duration-100 hover:scale-135 hover:ring-1 hover:ring-white/60 focus:outline-none cursor-pointer"
                      style={{
                        width: `${cellSize}px`,
                        height: `${cellSize}px`,
                        backgroundColor: LEVEL_COLORS[day.level],
                        border:
                          day.level === 0
                            ? '1px solid rgba(255,255,255,0.03)'
                            : '1px solid rgba(255,255,255,0.07)',
                      }}
                    />
                  ) : (
                    <span
                      key={`empty-${wIdx}-${dIdx}`}
                      style={{ width: `${cellSize}px`, height: `${cellSize}px` }}
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer legend & interactive hover readout */}
      <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#8c95a1]">
        <span className="truncate">
          {hovered ? (
            <>
              <strong className="text-[#e8ebef] font-medium">
                {hovered.count} {hovered.count === 1 ? 'commit' : 'commits'}
              </strong>{' '}
              on {formatReadableDate(hovered.date)}
            </>
          ) : (
            <>
              {data.activeDays} active days · longest streak {data.longestStreak}d
            </>
          )}
        </span>

        <div className="flex items-center gap-1 shrink-0 select-none">
          <span className="text-[10px] mr-0.5">Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className="w-[8px] h-[8px] rounded-[2px] inline-block"
              style={{
                backgroundColor: LEVEL_COLORS[lvl],
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            />
          ))}
          <span className="text-[10px] ml-0.5">More</span>
        </div>
      </div>
    </div>
  );
}
