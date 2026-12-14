'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/data/portfolio';
import type { ContributionsPayload } from '@/app/api/github-contributions/route';
import KoiPondCanvas, { type PondRippleTrigger } from '@/components/KoiPondCanvas';
import TopBar from '@/components/TopBar';
import IntroStage from '@/components/IntroStage';
import ProjectVisual from '@/components/ProjectVisual';
import ProjectCaseStudyModal from '@/components/ProjectCaseStudyModal';
import ResumeModal from '@/components/ResumeModal';
import GitHubActivityModal from '@/components/GitHubActivityModal';
import { GitHubIcon } from '@/components/Icons';

const TOTAL_STOPS = PORTFOLIO_PROJECTS.length + 1; // 00 (Intro) + 01..13 (13 Projects) = 14 stops
const MAX_INDEX = TOTAL_STOPS - 1;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export default function PortfolioStage() {
  const [targetPos, setTargetPos] = useState(0);
  const [renderPos, setRenderPos] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);

  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commitsOpen, setCommitsOpen] = useState(false);
  const [rippleTrigger, setRippleTrigger] = useState<PondRippleTrigger | null>(null);

  // Live GitHub contributions data
  const [githubData, setGithubData] = useState<ContributionsPayload | null>(null);
  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState<string | null>(null);

  // Slider scrubbing state
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number; startPos: number } | null>(null);

  const anyModalOpen = Boolean(selectedProject || resumeOpen || commitsOpen);

  useEffect(() => {
    let active = true;
    fetch('/api/github-contributions')
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as ContributionsPayload;
      })
      .then((payload) => {
        if (!active) return;
        setGithubData(payload);
        setGithubLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setGithubError('Unable to reach GitHub right now');
        setGithubLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const jumpTo = useCallback((stopIndex: number) => {
    const next = clamp(stopIndex, 0, MAX_INDEX);
    targetRef.current = next;
    setTargetPos(next);
  }, []);

  const triggerBoop = useCallback((x: number, y: number) => {
    setRippleTrigger({ id: Date.now() + Math.random(), x, y });
  }, []);

  // Smooth spring animation loop for horizontal scrub & 3D coverflow transforms
  useEffect(() => {
    let raf = 0;
    const animate = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) > 0.0008) {
        currentRef.current += diff * 0.12;
        setRenderPos(currentRef.current);
      } else if (currentRef.current !== targetRef.current) {
        currentRef.current = targetRef.current;
        setRenderPos(currentRef.current);
      }
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Wheel & Keyboard scrubbing across stops 00..13
  useEffect(() => {
    let snapTimer: ReturnType<typeof setTimeout> | null = null;

    const scheduleSnap = () => {
      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        if (!draggingRef.current) {
          const snapped = Math.round(targetRef.current);
          targetRef.current = snapped;
          setTargetPos(snapped);
        }
      }, 150);
    };

    const onWheel = (e: WheelEvent) => {
      if (anyModalOpen) return;
      // Allow horizontal scrolling inside the compact GitHub heatmap on narrow viewports
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[role="grid"]') && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      e.preventDefault();
      const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const next = clamp(targetRef.current + dominant * 0.0024, 0, MAX_INDEX);
      targetRef.current = next;
      setTargetPos(next);
      scheduleSnap();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (anyModalOpen) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(targetEl.tagName)) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpTo(Math.round(targetRef.current) + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpTo(Math.round(targetRef.current) - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpTo(MAX_INDEX);
      } else if (e.key === 'Enter') {
        const idx = Math.round(targetRef.current);
        if (idx >= 1 && idx <= PORTFOLIO_PROJECTS.length) {
          setSelectedProject(PORTFOLIO_PROJECTS[idx - 1]);
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      if (snapTimer) clearTimeout(snapTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anyModalOpen, jumpTo]);

  // Pointer drag on skeuomorphic bottom slider
  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = 26;
    const ratio = clamp((clientX - (rect.left + pad)) / Math.max(1, rect.width - pad * 2), 0, 1);
    const next = ratio * MAX_INDEX;
    targetRef.current = next;
    setTargetPos(next);
  }, []);

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handleSliderPointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const snapped = Math.round(targetRef.current);
    targetRef.current = snapped;
    setTargetPos(snapped);
  };

  // Touch swipe on the stage
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (anyModalOpen || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, startPos: targetRef.current };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || anyModalOpen || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = touchStartRef.current.x - t.clientX;
    const dy = touchStartRef.current.y - t.clientY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      const next = clamp(touchStartRef.current.startPos + dx / 260, 0, MAX_INDEX);
      targetRef.current = next;
      setTargetPos(next);
    }
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current) return;
    touchStartRef.current = null;
    const snapped = Math.round(targetRef.current);
    targetRef.current = snapped;
    setTargetPos(snapped);
  };

  const activeStop = Math.round(renderPos);
  const progressRatio = renderPos / MAX_INDEX;

  // Intro optical depth as user scrubs right into projects
  const introOffset = -renderPos;
  const introShiftX = introOffset * 420;
  const introBlur = clamp(renderPos * 9, 0, 14);
  const introOpacity = clamp(1 - renderPos * 0.72, 0.14, 1);
  const introScale = clamp(1 - renderPos * 0.08, 0.88, 1);

  return (
    <div
      className="pond-dot-grid relative w-screen h-dvh overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Ambient Living Koi Pond Canvas */}
      <KoiPondCanvas rippleTrigger={rippleTrigger} />

      {/* Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Top Chrome: Contact Capsule (Left) + YAALA Logo Mark (Right) */}
      <TopBar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommits={() => setCommitsOpen(true)}
        onGoHome={() => jumpTo(0)}
        activeStop={activeStop}
      />

      {/* Main Horizontal 3D Stage */}
      <main
        className={`relative z-10 w-full h-full flex items-center justify-center transition-[filter,transform,opacity] duration-300 ${
          anyModalOpen ? 'blur-[18px] opacity-30 scale-[0.95] pointer-events-none' : ''
        }`}
      >
        {/* Stop 00: Intro + Experience Tree + Live GitHub Green Boxes */}
        <div
          className="absolute inset-0 flex items-center justify-center px-4 pb-[106px] pt-[68px] overflow-y-auto dark-scroll"
          style={{
            transform: `translate3d(${introShiftX}px, 0, 0) scale(${introScale})`,
            filter: introBlur > 0.2 ? `blur(${introBlur.toFixed(1)}px)` : 'none',
            opacity: introOpacity,
            pointerEvents: renderPos < 0.45 ? 'auto' : 'none',
            zIndex: renderPos < 0.5 ? 20 : 5,
          }}
        >
          <div className="my-auto">
            <IntroStage
              githubData={githubData}
              githubLoading={githubLoading}
              githubError={githubError}
              onBoop={triggerBoop}
              onOpenCommits={() => setCommitsOpen(true)}
              onJumpToProjects={() => jumpTo(1)}
            />
          </div>
        </div>

        {/* Stops 01..13: 3D Perspective Coverflow Project Cards */}
        <div
          className="absolute inset-0 flex items-center justify-center pb-[96px] pt-[56px] pointer-events-none"
          style={{ perspective: '1500px' }}
        >
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            const stopNum = idx + 1;
            const delta = stopNum - renderPos; // 0 when centered
            const absDelta = Math.abs(delta);

            // Cull far-off cards cleanly for smooth 60fps performance
            if (absDelta > 2.8) return null;

            const isCentered = absDelta < 0.35;
            // Extra gap between Intro (00) and Card 01 so card 01 peeks gently on the right edge of 00
            const baseSpacing = 540;
            const translateX =
              renderPos < 1 && stopNum === 1
                ? delta * 620
                : delta * baseSpacing;
            const rotateY = clamp(-delta * 20, -34, 34);
            const translateZ = -Math.min(absDelta * 165, 290);
            const blurPx = clamp((absDelta - 0.12) * 5.2, 0, 10);
            const opacity = clamp(1 - absDelta * 0.38, 0.18, 1);

            return (
              <div
                key={project.id}
                className="absolute w-[min(450px,calc(100vw-44px))] pointer-events-auto"
                style={{
                  transform: `translate3d(${translateX.toFixed(1)}px, 0, ${translateZ.toFixed(
                    1
                  )}px) rotateY(${rotateY.toFixed(2)}deg)`,
                  filter: blurPx > 0.25 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                  opacity,
                  zIndex: Math.round(40 - absDelta * 10),
                }}
              >
                {/* Eyebrow above card */}
                <div className="mb-2.5 flex items-center justify-between font-mono text-[12px] text-[#8c95a1] px-0.5">
                  <span>{project.eyebrow}</span>
                  <span className="tabular-nums text-[#6d7684]">{project.index} / 13</span>
                </div>

                {/* Main Card Body */}
                <div
                  role="button"
                  tabIndex={isCentered ? 0 : -1}
                  aria-label={`Open ${project.title} project details`}
                  onClick={() => {
                    if (isCentered) {
                      setSelectedProject(project);
                    } else {
                      jumpTo(stopNum);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isCentered) setSelectedProject(project);
                      else jumpTo(stopNum);
                    }
                  }}
                  className={`group relative w-full aspect-[1.06/1] rounded-[18px] overflow-hidden cursor-pointer transition-shadow duration-300 ${
                    isCentered
                      ? 'ring-1 ring-white/[0.16] shadow-[0_32px_90px_rgba(0,0,0,0.85)]'
                      : 'ring-1 ring-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                  }`}
                >
                  <ProjectVisual project={project} size="card" />

                  {/* Subtle glass specular sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] opacity-60 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Subtle bottom hover cue when centered */}
                  {isCentered && (
                    <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#06080b]/75 backdrop-blur-md border border-white/15 font-mono text-[10.5px] text-[#e8ebef] opacity-0 group-hover:opacity-100 transition-opacity">
                      open case study ↗
                    </div>
                  )}
                </div>

                {/* Card Footer Metadata + Quick Links */}
                <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
                  <button
                    type="button"
                    onClick={() => (isCentered ? setSelectedProject(project) : jumpTo(stopNum))}
                    className="font-sans font-medium text-[15px] text-[#e8ebef] hover:text-white transition-colors truncate cursor-pointer"
                  >
                    {project.title}
                  </button>

                  <div className="flex items-center gap-3 font-mono text-[12.5px] text-[#8c95a1] shrink-0">
                    <span className="hidden sm:inline">{project.kind}</span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-[#c3c9d1] hover:text-white transition-colors"
                        title={`Visit ${project.title} live`}
                      >
                        <span>live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[#8c95a1] hover:text-white transition-colors"
                        title={`View ${project.title} on GitHub`}
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Mirrored Floor Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none mt-2 w-full h-14 rounded-[18px] overflow-hidden opacity-[0.12] -scale-y-100"
                  style={{
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
                  }}
                >
                  <div className="w-full h-[360px]">
                    <ProjectVisual project={project} size="card" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom Fixed Skeuomorphic Scrub Slider + Stops 00..13 */}
      <nav
        aria-label="Portfolio timeline scrubber"
        className={`fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(600px,calc(100vw-28px))] transition-opacity duration-300 ${
          anyModalOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Recessed Slider Well */}
        <div
          ref={trackRef}
          role="slider"
          aria-label="Scrub between intro and projects"
          aria-valuemin={0}
          aria-valuemax={MAX_INDEX}
          aria-valuenow={Math.round(targetPos)}
          tabIndex={0}
          onPointerDown={handleSliderPointerDown}
          onPointerMove={handleSliderPointerMove}
          onPointerUp={handleSliderPointerUp}
          onPointerCancel={handleSliderPointerUp}
          className="slider-well h-[58px] sm:h-[64px] px-[26px] flex items-center cursor-grab active:cursor-grabbing touch-none"
        >
          {/* Inner Groove */}
          <div className="slider-groove relative w-full h-[7px] rounded-full">
            {/* Subtle progress fill */}
            <div
              className="absolute left-0 top-0 bottom-0 rounded-full bg-white/[0.12]"
              style={{ width: `${(progressRatio * 100).toFixed(2)}%` }}
            />

            {/* Skeuomorphic Brushed Charcoal Knob */}
            <div
              className="slider-cap absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full pointer-events-none"
              style={{
                left: `${(progressRatio * 100).toFixed(3)}%`,
              }}
            />
          </div>
        </div>

        {/* Numeric Stops 00..13 */}
        <div className="mt-2 px-2 flex items-center justify-between font-mono text-[11px] sm:text-[12px] tabular-nums">
          {Array.from({ length: TOTAL_STOPS }).map((_, stopIdx) => {
            const label = String(stopIdx).padStart(2, '0');
            const isActive = activeStop === stopIdx;
            const title =
              stopIdx === 0
                ? 'Intro & GitHub Commits'
                : PORTFOLIO_PROJECTS[stopIdx - 1].title;

            return (
              <button
                key={label}
                type="button"
                onClick={() => jumpTo(stopIdx)}
                title={`${label} — ${title}`}
                aria-current={isActive ? 'step' : undefined}
                className={`px-1 py-0.5 rounded transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#e8ebef] font-semibold opacity-100 scale-105'
                    : 'text-[#8c95a1] opacity-65 hover:opacity-100 hover:text-[#d4dae2]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Subtle Bottom-Right Navigation Hint (Desktop) */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex fixed bottom-6 right-6 z-20 items-center gap-2 font-mono text-[11px] text-[#5e6672] pointer-events-none transition-opacity ${
          anyModalOpen ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span>scroll · drag · ← →</span>
      </div>

      {/* Overlays */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <GitHubActivityModal
        open={commitsOpen}
        onClose={() => setCommitsOpen(false)}
        data={githubData}
        loading={githubLoading}
        error={githubError}
      />
    </div>
  );
}
