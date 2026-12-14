'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import RollingText from './RollingText';
import { PROJECTS_DATA, Project } from '@/data/projects';
import { Sparkles, Layers } from 'lucide-react';

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'security' | 'utility' | 'ai' | 'professional'>('all');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.type === activeFilter;
  });

  return (
    <section id="work" className="py-24 md:py-36 bg-[#121110] text-[#F8F5EE] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <SectionHeading
          number="03"
          category="SHIPPED ON GITHUB & VERCEL"
          title="SELECTED WORK"
          subtitle="Live full-stack web applications, cybersecurity tools, AI systems, and brand identity work — all shipped and open-source."
          theme="dark"
        />

        {/* Filter Pills with Pacôme Pertant-Style Spring Indicator */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12 sm:mb-16">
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
                onClick={() => setActiveFilter(tab.value as any)}
                className={`group relative px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'text-[#121110] border-[#F8F5EE] font-semibold'
                    : 'bg-white/[0.03] text-[#A8A29E] border-white/10 hover:border-white/30 hover:text-[#F8F5EE]'
                }`}
              >
                {/* Fluid Spring Pill Slider */}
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

        {/* Projects Grid with Pacôme Sibling Focus Dimmer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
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

        {/* Modular Architecture Callout Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A8A29E]"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-white/5 text-[var(--accent-light)]">
              <Layers className="w-4 h-4" />
            </span>
            <span>MODULAR ARCHITECTURE: Add or modify projects via `src/data/projects.ts` without touching components.</span>
          </div>
          <a
            href="#experience"
            className="text-[var(--accent-light)] hover:underline whitespace-nowrap"
          >
            VIEW DETAILED EXPERIENCE →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
