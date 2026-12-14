'use client';

import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import { GitHubIcon } from '@/components/Icons';
import ProjectVisual from '@/components/ProjectVisual';

interface ProjectCaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-50 bg-[#06080b]/82 backdrop-blur-xl overflow-y-auto dark-scroll"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Sticky Top Bar ([close] left, esc right) */}
      <div className="sticky top-0 z-20 bg-gradient-to-b from-[#06080b] via-[#06080b]/90 to-transparent px-6 py-5">
        <div className="max-w-[680px] mx-auto flex items-center justify-between font-mono text-[13px]">
          <button
            type="button"
            onClick={onClose}
            className="text-[#c3c9d1] hover:text-[#e8ebef] transition-colors cursor-pointer"
          >
            [close]
          </button>
          <span className="text-[#6d7684]">esc</span>
        </div>
      </div>

      {/* Single-Column Reading Container (exact 680px editorial rhythm) */}
      <article className="max-w-[680px] mx-auto px-6 pb-24 pt-2">
        {/* Hero Visual Frame */}
        <div className="w-full aspect-[1.25/1] sm:aspect-[1.45/1] rounded-[16px] overflow-hidden border border-white/[0.1] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          <ProjectVisual project={project} size="hero" />
        </div>

        {/* Header */}
        <div className="mt-8">
          <div className="font-mono text-[12.5px] text-[#8c95a1] flex items-center gap-3">
            <span>{project.index}</span>
            <span>{project.kind.toLowerCase()}</span>
            <span>{project.year}</span>
          </div>

          <h2 className="mt-2 font-sans font-semibold text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.025em] text-[#e8ebef]">
            {project.title}
          </h2>

          <p className="mt-4 text-[17px] sm:text-[18.5px] leading-[1.75] text-[#c3c9d1]">
            {project.summary}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e8ebef] text-[#06080b] font-mono text-[12.5px] font-medium hover:bg-white transition-colors"
              >
                <span>visit live site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#121418] border border-white/[0.12] text-[#e8ebef] font-mono text-[12.5px] hover:bg-[#1a1d22] hover:border-white/[0.22] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>view source</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8c95a1]" />
              </a>
            )}
          </div>
        </div>

        {/* 4-column Metadata Strip */}
        <div className="mt-8 py-5 border-y border-dashed border-white/[0.12] grid grid-cols-2 sm:grid-cols-4 gap-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8c95a1]">
              role
            </div>
            <div className="mt-1 text-[13.5px] text-[#e8ebef] leading-snug">
              {project.role}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8c95a1]">
              scope
            </div>
            <div className="mt-1 text-[13.5px] text-[#e8ebef] leading-snug">
              {project.scope}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8c95a1]">
              year
            </div>
            <div className="mt-1 text-[13.5px] text-[#e8ebef] leading-snug">
              {project.year}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8c95a1]">
              status
            </div>
            <div className="mt-1 text-[13.5px] text-[#e8ebef] leading-snug">
              {project.liveUrl ? 'Live on Vercel' : project.githubUrl ? 'Open Source' : 'Active Studio'}
            </div>
          </div>
        </div>

        {/* Problem */}
        <section className="mt-10">
          <h3 className="pv-heading font-sans font-semibold text-[21px] leading-[1.35] tracking-[-0.015em] text-[#e8ebef]">
            The problem worth solving
          </h3>
          <p className="mt-3 text-[16.5px] leading-[1.8] text-[#c3c9d1]">
            {project.problem}
          </p>
        </section>

        {/* What I Built */}
        <section className="mt-10">
          <h3 className="pv-heading font-sans font-semibold text-[21px] leading-[1.35] tracking-[-0.015em] text-[#e8ebef]">
            What I built
          </h3>
          <ul className="mt-4 space-y-3 text-[16px] leading-[1.75] text-[#c3c9d1]">
            {project.built.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="font-mono text-[#6d7684] select-none shrink-0 mt-[1px]">
                  ─
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3-Column Metrics */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-[#0e1116] border border-white/[0.08] p-4"
            >
              <div className="font-sans font-semibold text-[20px] text-[#e8ebef] tracking-tight">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-[11.5px] text-[#8c95a1] leading-snug">
                {metric.label}
              </div>
            </div>
          ))}
        </section>

        {/* Stack */}
        <section className="mt-10">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#8c95a1] mb-3">
            stack & tools
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-[#121418] border border-white/[0.08] font-mono text-[12px] text-[#c3c9d1]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Glass Quote Callout */}
        <section className="mt-10">
          <div className="rounded-2xl bg-[#101319] border border-white/[0.09] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <p className="text-[18px] sm:text-[19.5px] font-medium leading-[1.6] text-[#9aa3af]">
              <strong className="pv-highlight font-medium">{project.craftNote}</strong>
            </p>
          </div>
        </section>

        {/* Bottom Close Footer */}
        <div className="mt-12 pt-6 border-t border-dashed border-white/[0.12] flex items-center justify-between font-mono text-[13px]">
          <button
            type="button"
            onClick={onClose}
            className="text-[#c3c9d1] hover:text-[#e8ebef] transition-colors cursor-pointer"
          >
            [close]
          </button>
          <span className="text-[#6d7684]">esc</span>
        </div>
      </article>
    </div>
  );
}
