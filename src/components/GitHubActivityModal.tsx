'use client';

import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ContributionsPayload } from '@/app/api/github-contributions/route';
import { PORTFOLIO_PROJECTS, PROFILE } from '@/data/portfolio';
import GitHubCommitsGraph from '@/components/GitHubCommitsGraph';

interface GitHubActivityModalProps {
  open: boolean;
  onClose: () => void;
  data: ContributionsPayload | null;
  loading: boolean;
  error: string | null;
}

export default function GitHubActivityModal({
  open,
  onClose,
  data,
  loading,
  error,
}: GitHubActivityModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const githubProjects = PORTFOLIO_PROJECTS.filter((p) => Boolean(p.githubUrl));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GitHub contributions and repositories"
      className="fixed inset-0 z-50 bg-[#06080b]/82 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[920px] max-h-[88dvh] rounded-[16px] overflow-hidden bg-[#0e1116] border border-white/[0.11] shadow-[0_32px_90px_rgba(0,0,0,0.85)] flex flex-col">
        {/* Top bar */}
        <div className="shrink-0 h-12 px-4 sm:px-5 bg-[#14171e] border-b border-white/[0.08] flex items-center justify-between font-mono text-[12px]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[#c3c9d1] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>close</span>
            <span className="text-[#6d7684] hidden sm:inline">esc</span>
          </button>

          <span className="text-[#8c95a1]">
            ~/github · @{PROFILE.githubUsername}
          </span>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#e8ebef] hover:underline"
          >
            <span>profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 dark-scroll">
          {/* Summary Stats */}
          {data && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Last 12 Months', value: data.totalContributions.toLocaleString() },
                { label: 'Active Days', value: `${data.activeDays}` },
                { label: 'Current Streak', value: `${data.currentStreak}d` },
                { label: 'Longest Streak', value: `${data.longestStreak}d` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#0a0c10] border border-white/[0.08] p-3.5"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#8c95a1]">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-sans font-semibold text-[22px] text-[#e8ebef] tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Full 53-week GitHub green boxes */}
          <GitHubCommitsGraph
            data={data}
            loading={loading}
            error={error}
            variant="expanded"
          />

          {/* Public Repositories Index */}
          <div>
            <div className="flex items-center justify-between mb-3 font-mono text-[11.5px] text-[#8c95a1]">
              <span>~/repositories ({githubProjects.length} shipped)</span>
              <span>live github links</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {githubProjects.map((repo) => (
                <div
                  key={repo.id}
                  className="rounded-xl bg-[#0a0c10] border border-white/[0.08] hover:border-white/[0.16] p-3.5 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#6d7684]">{repo.index}</span>
                      <span className="font-sans font-medium text-[14px] text-[#e8ebef] truncate">
                        {repo.title}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#8c95a1] line-clamp-2 leading-relaxed">
                      {repo.kind} · {repo.scope}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0 font-mono text-[11px]">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#39d353] hover:underline inline-flex items-center gap-0.5"
                      >
                        live <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    {repo.githubUrl && (
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#c3c9d1] hover:text-white inline-flex items-center gap-0.5"
                      >
                        repo <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
