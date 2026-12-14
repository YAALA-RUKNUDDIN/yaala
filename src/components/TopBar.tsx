'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Copy,
  Check,
  FileText,
  Mail,
  GitCommitHorizontal,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';

interface TopBarProps {
  onOpenResume: () => void;
  onOpenCommits: () => void;
  onGoHome: () => void;
  activeStop: number;
}

export default function TopBar({
  onOpenResume,
  onOpenCommits,
  onGoHome,
  activeStop,
}: TopBarProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const key = e.key.toLowerCase();
      if (key === 'escape') {
        setOpen(false);
      } else if (open) {
        if (key === 'g') {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          setOpen(false);
        } else if (key === 'l') {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          setOpen(false);
        } else if (key === 'r') {
          onOpenResume();
          setOpen(false);
        } else if (key === 'c') {
          handleCopyEmail();
        } else if (key === 'k') {
          onOpenCommits();
          setOpen(false);
        } else if (key === 'e') {
          window.location.href = `mailto:${PROFILE.email}`;
          setOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onOpenResume, onOpenCommits]);

  return (
    <header className="fixed top-4 left-4 right-4 sm:top-[18px] sm:left-5 sm:right-5 z-40 flex items-start justify-between pointer-events-none">
      {/* Top-Left Prismatic Metallic Contact Capsule */}
      <div ref={menuRef} className="pointer-events-auto">
        <div
          className={`contact-shell transition-[width] duration-300 ease-out ${
            open ? 'w-[288px] sm:w-[316px]' : 'w-[128px]'
          }`}
        >
          <div className="contact-inner overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle contact menu"
              className="w-full h-[39px] px-4 flex items-center justify-between font-mono text-[13.5px] font-medium text-[#d4dae2] hover:text-[#e8ebef] transition-colors cursor-pointer"
            >
              <span>contact</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#8c95a1] transition-transform duration-200 ${
                  open ? 'rotate-180 text-[#e8ebef]' : ''
                }`}
              />
            </button>

            {open && (
              <div className="border-t border-white/[0.08] p-1.5 space-y-0.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <GitHubIcon className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef]" />
                    <span>github</span>
                  </span>
                  <kbd className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] text-[#8c95a1] flex items-center justify-center">
                    G
                  </kbd>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef]" />
                    <span>linkedin</span>
                  </span>
                  <kbd className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] text-[#8c95a1] flex items-center justify-center">
                    L
                  </kbd>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onOpenResume();
                    setOpen(false);
                  }}
                  className="w-full group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef]" />
                    <span>resume</span>
                  </span>
                  <kbd className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] text-[#8c95a1] flex items-center justify-center">
                    R
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenCommits();
                    setOpen(false);
                  }}
                  className="w-full group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <GitCommitHorizontal className="w-3.5 h-3.5 text-[#39d353]" />
                    <span>git commits</span>
                  </span>
                  <kbd className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] text-[#8c95a1] flex items-center justify-center">
                    K
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#39d353]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef]" />
                    )}
                    <span className={copied ? 'text-[#39d353]' : ''}>
                      {copied ? 'email copied' : 'copy email'}
                    </span>
                  </span>
                  <kbd className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] text-[#8c95a1] flex items-center justify-center">
                    C
                  </kbd>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between px-2.5 py-2 rounded-[10px] font-mono text-[13px] text-[#c3c9d1] hover:text-[#e8ebef] hover:bg-white/[0.07] transition-colors"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef] shrink-0" />
                    <span className="truncate text-[12px]">{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8c95a1] group-hover:text-[#e8ebef]" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top-Right Anchored Yaala Brand Mark */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onGoHome}
          title={activeStop === 0 ? 'YAALA — Home' : 'Return to Intro (00)'}
          className="group h-[41px] px-3.5 rounded-full bg-[#101216]/85 backdrop-blur-md border border-white/[0.09] hover:border-white/[0.2] flex items-center gap-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.5)] transition-all cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.logoMarkWhite}
            alt="YAALA Logo Mark"
            className="h-4 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="font-mono text-[12.5px] font-medium tracking-[0.18em] text-[#e8ebef]">
            {PROFILE.name}
          </span>
        </button>
      </div>
    </header>
  );
}
