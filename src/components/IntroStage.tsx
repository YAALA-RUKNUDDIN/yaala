'use client';

import { useState } from 'react';
import { PenTool, Code2, Cpu, ArrowRight } from 'lucide-react';
import { EXPERIENCE_TREE, PROFILE } from '@/data/portfolio';
import type { ContributionsPayload } from '@/app/api/github-contributions/route';
import GitHubCommitsGraph from '@/components/GitHubCommitsGraph';

interface IntroStageProps {
  githubData: ContributionsPayload | null;
  githubLoading: boolean;
  githubError: string | null;
  onBoop: (x: number, y: number) => void;
  onOpenCommits: () => void;
  onJumpToProjects: () => void;
}

export default function IntroStage({
  githubData,
  githubLoading,
  githubError,
  onBoop,
  onOpenCommits,
  onJumpToProjects,
}: IntroStageProps) {
  const [expandedId, setExpandedId] = useState<string>('qgraphy');
  const [booped, setBooped] = useState(false);

  const handleAvatarBoop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBoop(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setBooped(true);
    setTimeout(() => setBooped(false), 380);
  };

  return (
    <section
      aria-label="Introduction and experience"
      className="relative w-[min(568px,calc(100vw-32px))] select-none"
    >
      {/* Subtle handwritten calligraphic "Yaala" stroke behind header */}
      <svg
        viewBox="0 0 540 155"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[78px] -left-[18px] w-[420px] sm:w-[495px] h-auto opacity-85"
      >
        <path
          d="M 28 24 C 36 52, 46 72, 62 74 C 76 76, 90 42, 102 18 C 92 64, 72 114, 54 142 M 114 96 C 102 96, 94 110, 102 116 C 110 122, 126 106, 134 94 C 132 106, 134 116, 144 116 C 154 116, 166 100, 174 94 C 162 96, 156 110, 164 116 C 172 122, 188 106, 196 94 C 194 106, 196 116, 208 115 C 224 114, 242 54, 254 22 C 244 64, 234 102, 244 114 C 254 124, 274 106, 286 94 C 274 98, 268 111, 276 116 C 284 121, 300 105, 308 94 C 306 106, 312 116, 336 112 C 378 106, 444 98, 514 98"
          stroke="#3b4048"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="signature-stroke"
        />
      </svg>

      {/* Header row: Interactive Portrait + Logo Badge + YAALA */}
      <div className="relative z-10 flex items-center gap-4">
        <button
          type="button"
          onClick={handleAvatarBoop}
          aria-label="Boop Yaala avatar for a pond ripple"
          title="Click to ripple the pond"
          className={`relative shrink-0 w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-[22px] p-[2px] bg-gradient-to-b from-white/20 via-white/10 to-white/[0.04] shadow-[0_14px_34px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-300 ${
            booped ? 'scale-90 -rotate-6' : 'hover:scale-105 hover:-rotate-2'
          }`}
        >
          <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#121418] relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.avatar}
              alt="Yaala Ruknuddin portrait"
              className="w-full h-full object-cover object-[64%_16%] scale-125"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[20px]" />
          </div>
          {/* Yaala official logo mark stamp */}
          <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg bg-[#0d1015] border border-white/15 shadow-lg flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.logoMarkWhite}
              alt="YAALA mark"
              className="w-4 h-4 object-contain"
            />
          </span>
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h1 className="font-sans font-semibold text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.025em] text-[#e8ebef]">
              {PROFILE.name}
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#121418] border border-white/[0.08] font-mono text-[10.5px] text-[#8c95a1]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#39d353]" />
              available
            </span>
          </div>
          <p className="font-mono text-[12.5px] sm:text-[14px] leading-[1.45] text-[#8c95a1] mt-1">
            {PROFILE.tagline}
          </p>
        </div>
      </div>

      {/* Bio paragraph with tactile hardware pills */}
      <p className="relative z-10 mt-5 text-[16.5px] sm:text-[19.5px] leading-[1.9] text-[#c3c9d1] font-normal">
        I{' '}
        <span className="tactile-pill">
          <PenTool className="w-3.5 h-3.5 text-[#9ca4b0]" />
          design products
        </span>
        ,{' '}
        <span className="tactile-pill">
          <Code2 className="w-3.5 h-3.5 text-[#9ca4b0]" />
          write code
        </span>
        , and ship practical{' '}
        <span className="tactile-pill">
          <Cpu className="w-3.5 h-3.5 text-[#9ca4b0]" />
          AI systems
        </span>{' '}
        people can actually use.
      </p>

      {/* Interactive ~/experience ASCII Directory Tree */}
      <div className="relative z-10 mt-5 font-mono text-[13px] sm:text-[14.5px] leading-[1.58] text-[#8c95a1] select-text">
        <div className="flex items-center justify-between">
          <span className="text-[#8c95a1]">~/experience</span>
          <button
            type="button"
            onClick={onJumpToProjects}
            className="inline-flex items-center gap-1 text-[11.5px] text-[#8c95a1] hover:text-[#e8ebef] transition-colors cursor-pointer"
          >
            <span>13 projects</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="mt-1 space-y-0.5">
          {EXPERIENCE_TREE.map((node, index) => {
            const isLast = index === EXPERIENCE_TREE.length - 1;
            const isOpen = expandedId === node.id;
            const branchGlyph = isOpen ? '├─>' : isLast ? '└──' : '├──';
            const trunkGlyph = isLast ? '   ' : '│  ';

            return (
              <div key={node.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : node.id)}
                  className="group w-full text-left flex items-center gap-2 py-[1px] rounded hover:text-[#e8ebef] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[#565d68] whitespace-pre">{branchGlyph}</span>
                  <span
                    className={
                      isOpen
                        ? 'text-[#e8ebef] font-medium'
                        : 'text-[#9aa3af] group-hover:text-[#e8ebef]'
                    }
                  >
                    {node.folder}
                  </span>
                  <span className="text-[#565d68] text-[12px]">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="text-[12px] sm:text-[13px] leading-[1.55] text-[#8c95a1]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#4a515c] whitespace-pre">{trunkGlyph} ├──</span>
                      <span className="text-[#c3c9d1]">{node.role}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#4a515c] whitespace-pre">{trunkGlyph} └──</span>
                      <span>
                        {node.period} · {node.note}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-2.5 text-[12px] text-[#6d7684]">
          5 roles · bhatkal, india · building since 2023
        </p>
      </div>

      {/* Live GitHub Contributions Green Boxes */}
      <div className="relative z-10 mt-4">
        <GitHubCommitsGraph
          data={githubData}
          loading={githubLoading}
          error={githubError}
          variant="compact"
          onExpand={onOpenCommits}
        />
      </div>
    </section>
  );
}
