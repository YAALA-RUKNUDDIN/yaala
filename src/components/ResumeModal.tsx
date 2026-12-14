'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Minus, Plus, Printer, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Yaala Ruknuddin Resume Viewer"
      className="fixed inset-0 z-50 bg-[#06080b]/78 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Desktop PDF Window Chrome matching designengineer.fyi */}
      <div className="w-full max-w-[900px] h-[min(88dvh,860px)] rounded-[14px] overflow-hidden bg-[#1c1d20] border border-white/[0.12] shadow-[0_32px_90px_rgba(0,0,0,0.85)] flex flex-col">
        {/* Window Top Bar */}
        <div className="shrink-0 h-11 px-3.5 bg-gradient-to-b from-[#2d2f34] to-[#25272b] border-b border-white/[0.08] flex items-center justify-between gap-3 font-mono text-[12px] text-[#c3c9d1]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[#c3c9d1] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>close</span>
            <span className="text-[#6d7684] hidden sm:inline">esc</span>
          </button>

          <span className="text-[#9aa3af] truncate">yaala-ruknuddin-resume.pdf</span>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/25 border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(75, z - 10))}
                aria-label="Zoom out"
                className="p-0.5 hover:text-white cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-10 text-center tabular-nums text-[11px]">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(130, z + 10))}
                aria-label="Zoom in"
                className="p-0.5 hover:text-white cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">print</span>
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>linkedin</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Paper Viewport */}
        <div className="flex-1 overflow-auto bg-[#2a2b2f] p-4 sm:p-7 dark-scroll">
          <div
            className="mx-auto bg-[#f7f7f5] text-[#171717] rounded-[4px] shadow-[0_14px_40px_rgba(0,0,0,0.45)] p-7 sm:p-10 transition-transform origin-top"
            style={{
              maxWidth: '760px',
              transform: `scale(${zoom / 100})`,
            }}
          >
            {/* Resume Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-black/10">
              <div>
                <h2 className="font-sans font-semibold text-[26px] tracking-[-0.03em] text-[#111]">
                  {PROFILE.fullName}
                </h2>
                <p className="text-[13.5px] text-[#555] mt-0.5">
                  Designer × Developer × AI/ML Engineer
                </p>
              </div>
              <p className="text-[12.5px] leading-relaxed text-[#3a3a3a] max-w-[360px]">
                Computer Science (AI &amp; ML) undergraduate and Design &amp; Digital Product Intern
                at <strong>Q-GRAPHY</strong>. Building practical web products, security tools,
                supervised ML workflows, and clean brand systems.
              </p>
            </div>

            {/* Contact Strip */}
            <div className="py-3 border-b border-black/10 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#333]">
              <span>{PROFILE.location}</span>
              <a href={`mailto:${PROFILE.email}`} className="underline">
                {PROFILE.email}
              </a>
              <span>{PROFILE.phone}</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                github.com/{PROFILE.githubUsername}
              </a>
            </div>

            {/* Experience */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111]">
                Experience
              </div>
              <div className="space-y-5 text-[12.5px] leading-relaxed text-[#2c2c2c]">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-[13.5px] text-[#111]">
                      Design &amp; Digital Product Intern — Q-GRAPHY
                    </strong>
                    <span className="font-mono text-[11px] text-[#5c6573]">
                      NOV 2025 – PRESENT
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1">
                    <li>
                      Maintained and optimized 15+ modular responsive frontend components across
                      active web properties.
                    </li>
                    <li>
                      Owned website content architecture, product catalog digitization, and
                      structured AI creative prompt pipelines.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-[13.5px] text-[#111]">
                      Freelance Web Developer — Client Projects
                    </strong>
                    <span className="font-mono text-[11px] text-[#5c6573]">
                      2024 – PRESENT
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1">
                    <li>
                      Delivered 5+ commercial web solutions and custom storefronts for clients
                      including RRB Foods and Truly Assam with on-time completion.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-[13.5px] text-[#111]">
                      Campus Leadership — NOVA Forum &amp; AITM Coding Club
                    </strong>
                    <span className="font-mono text-[11px] text-[#5c6573]">
                      2025 – PRESENT
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1">
                    <li>
                      Lead Brand &amp; Visual Designer for NOVA (AITM CSE AIML &amp; Data Science
                      Forum) and PR Lead for AITM Coding Club.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Shipped Projects */}
            <div className="mt-6 pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111]">
                Selected Work
              </div>
              <div className="space-y-2.5 text-[12.5px] leading-relaxed text-[#2c2c2c]">
                <p>
                  <strong>Mangenesis (Team Lead):</strong> AI mining analytics &amp; production
                  shortfall forecasting (Python, Scikit-learn, Pandas, FastAPI, React).
                </p>
                <p>
                  <strong>NOONLINE &amp; CLAWBACK:</strong> Global IANA timezone fairness &amp;
                  .ics scheduler; contract/lease/ToS trap detector with financial ledger &amp;
                  pushback redlines.
                </p>
                <p>
                  <strong>FRANKED, TRIPWIRE, SIGNet &amp; Faultline:</strong> Live DNS email
                  spoofing auditor, GitHub Actions YAML AST supply-chain analyzer (SARIF 2.1.0),
                  Punycode homograph workbench, and chaos-twin drift forensics.
                </p>
              </div>
            </div>

            {/* Education & Skills */}
            <div className="mt-6 pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111]">
                Education
              </div>
              <div className="text-[12.5px] leading-relaxed text-[#2c2c2c]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="text-[#111]">
                    AITM Bhatkal (VTU) — B.E. Computer Science (AI &amp; ML)
                  </strong>
                  <span className="font-mono text-[11px] text-[#5c6573]">
                    EXPECTED JULY 2027 · CGPA 7.8/10
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-black/10 grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111]">
                Skills
              </div>
              <div className="text-[12px] leading-relaxed text-[#2c2c2c] space-y-1">
                <p>
                  <strong>Languages:</strong> Python, TypeScript, JavaScript, SQL, HTML5, CSS3
                </p>
                <p>
                  <strong>Web &amp; Design:</strong> Next.js, React, Tailwind CSS, Figma, Design
                  Systems, Brand Identity, FastAPI, PostgreSQL, MySQL, Vercel
                </p>
                <p>
                  <strong>AI &amp; ML:</strong> Scikit-learn, Pandas, NumPy, Supervised Learning,
                  OCR, Prompt Engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
