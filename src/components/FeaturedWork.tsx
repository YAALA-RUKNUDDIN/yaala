'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import RollingText from './RollingText';
import { PROJECTS_DATA, SOCIAL_LINKS, Project } from '@/data/projects';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  ExternalLink,
  LayoutGrid,
  List,
} from 'lucide-react';

// Top 4 flagship projects shown as large visual cards when viewing "ALL WORK"
const FLAGSHIP_IDS = new Set(['noonline', 'clawback', 'franked', 'nova-aitm']);

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<
    'all' | 'security' | 'utility' | 'ai' | 'professional'
  >('all');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [showAllAsCards, setShowAllAsCards] = useState(false);
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.type === activeFilter;
  });

  // In "ALL WORK" mode (default compact layout): 4 flagship visual cards + 9 clean index rows
  const useTwoTierLayout = activeFilter === 'all' && !showAllAsCards;
  const cardProjects: Project[] = useTwoTierLayout
    ? filteredProjects.filter((p) => FLAGSHIP_IDS.has(p.id))
    : filteredProjects;
  const archiveProjects: Project[] = useTwoTierLayout
    ? filteredProjects.filter((p) => !FLAGSHIP_IDS.has(p.id))
    : [];

  return (
    <section
      id="work"
      className="py-24 md:py-36 bg-[#121110] text-[#F8F5EE] border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <SectionHeading
          number="03"
          category="SHIPPED ON GITHUB & VERCEL"
          title="SELECTED WORK"
          subtitle="Live full-stack web applications, cybersecurity tools, AI systems, and brand identity work — curated cleanly with every shipped repository included."
          theme="dark"
        />

        {/* Filter Pills + Optional Layout Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12 sm:mb-16">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {[
              { label: 'ALL WORK', value: 'all', count: PROJECTS_DATA.length },
              {
                label: 'SECURITY & DEVTOOLS',
                value: 'security',
                count: PROJECTS_DATA.filter((p) => p.type === 'security').length,
              },
              {
                label: 'DAILY UTILITIES',
                value: 'utility',
                count: PROJECTS_DATA.filter((p) => p.type === 'utility').length,
              },
              {
                label: 'AI & SYSTEMS',
                value: 'ai',
                count: PROJECTS_DATA.filter((p) => p.type === 'ai').length,
              },
              {
                label: 'BRAND & EXPERIENCE',
                value: 'professional',
                count: PROJECTS_DATA.filter((p) => p.type === 'professional').length,
              },
            ].map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value as typeof activeFilter)}
                  className={`group relative px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 border cursor-pointer ${
                    isActive
                      ? 'text-[#121110] border-[#F8F5EE] font-semibold'
                      : 'bg-white/[0.03] text-[#A8A29E] border-white/10 hover:border-white/30 hover:text-[#F8F5EE]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeWorkFilterPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F8F5EE] shadow-md -z-0"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-spring)] ${
                        isActive
                          ? 'bg-[#121110] scale-100'
                          : 'bg-white/40 scale-0 group-hover:scale-100'
                      }`}
                    />
                    <RollingText
                      text={tab.label}
                      triggerOnParentGroup={true}
                      stagger={false}
                    />
                  </span>

                  <span
                    className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-full transition-colors ${
                      isActive ? 'bg-black/10 text-black font-bold' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {activeFilter === 'all' && (
            <button
              type="button"
              onClick={() => setShowAllAsCards((v) => !v)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-white/30 font-mono text-[11px] uppercase tracking-wider text-[#A8A29E] hover:text-[#F8F5EE] transition-colors cursor-pointer"
            >
              {showAllAsCards ? (
                <>
                  <List className="w-3.5 h-3.5" />
                  <span>Compact Archive</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Expand All 13 Cards</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Tier 1: Flagship Visual Project Cards (2x2 clean grid in ALL mode, or filtered subset) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {cardProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isDimmed={hoveredProjectId !== null && hoveredProjectId !== project.id}
                onHoverStart={() => setHoveredProjectId(project.id)}
                onHoverEnd={() => setHoveredProjectId(null)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Tier 2: Clean, Uncrowded Shipped Archive Index for Remaining Projects */}
        {archiveProjects.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-2 border-b border-white/15">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-light)]">
                  COMPLETE REPOSITORY ARCHIVE
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-white mt-1">
                  MORE SHIPPED WORK ({String(archiveProjects.length).padStart(2, '0')})
                </h3>
              </div>
              <p className="font-mono text-xs text-[#A8A29E]">
                Click any row to inspect deliverables &amp; architecture
              </p>
            </div>

            <div className="divide-y divide-white/10 border-b border-white/10">
              {archiveProjects.map((project) => {
                const isOpen = expandedArchiveId === project.id;
                const isExternalLink = Boolean(project.link && project.link.startsWith('http'));

                return (
                  <div
                    key={project.id}
                    className="group transition-colors hover:bg-white/[0.025]"
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setExpandedArchiveId(isOpen ? null : project.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setExpandedArchiveId(isOpen ? null : project.id);
                        }
                      }}
                      className="py-5 px-2 sm:px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer"
                    >
                      {/* Left: Number + Title + Category */}
                      <div className="flex items-start sm:items-center gap-4 min-w-0 lg:w-[44%]">
                        <span className="font-mono text-xs text-[var(--accent-light)] shrink-0 mt-1 sm:mt-0">
                          {project.number}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight text-white group-hover:text-[var(--accent-light)] transition-colors">
                              {project.title}
                            </h4>
                            <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-[#A8A29E]">
                              {project.badge}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#A8A29E] mt-1 line-clamp-1">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Middle: Top 2 Stack Tags (Desktop) */}
                      <div className="hidden xl:flex items-center gap-1.5 shrink-0">
                        {project.deliverables.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10.5px] text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Right: Direct Links + Expand Chevron */}
                      <div className="flex items-center justify-between lg:justify-end gap-2.5 shrink-0">
                        <div className="flex items-center gap-2">
                          {isExternalLink && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F5EE] text-[#121110] font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              Live
                            </a>
                          )}
                          {!isExternalLink && project.link === '#experience' && (
                            <a
                              href="#experience"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white font-mono text-[11px] uppercase tracking-wider hover:border-white/35 transition-colors"
                            >
                              Details
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-white/85 font-mono text-[11px] uppercase tracking-wider hover:border-white/40 hover:text-white transition-colors"
                            >
                              <Code2 className="w-3 h-3" />
                              GitHub
                            </a>
                          )}
                        </div>

                        <ChevronDown
                          className={`w-4 h-4 text-[#A8A29E] transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[var(--accent-light)]' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {/* Smooth Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-2 sm:px-4 pb-6 pt-1 sm:pl-12 space-y-3">
                            <p className="text-sm text-[#C7C1B8] leading-relaxed max-w-3xl">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-[#87827B] mr-1">
                                ROLE: {project.role} · {project.year}
                              </span>
                              {project.deliverables.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10.5px] text-white/75"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* GitHub Footer Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A8A29E]"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-white/5 text-[var(--accent-light)]">
              <Code2 className="w-4 h-4" />
            </span>
            <span>
              ALL {PROJECTS_DATA.length} PROJECTS VERIFIED — LIVE ON VERCEL &amp; OPEN-SOURCE ON GITHUB.
            </span>
          </div>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--accent-light)] hover:underline whitespace-nowrap"
          >
            <span>VIEW GITHUB REPOSITORIES</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
