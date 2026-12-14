'use client';

import type { PortfolioProject } from '@/data/portfolio';

interface ProjectVisualProps {
  project: PortfolioProject;
  size?: 'card' | 'hero';
}

export default function ProjectVisual({ project, size = 'card' }: ProjectVisualProps) {
  const pad = size === 'hero' ? 'p-6 sm:p-8' : 'p-5';

  // NOVA uses Yaala's real brand construction grid artwork
  if (project.visual === 'nova' && project.image) {
    return (
      <div className="relative w-full h-full bg-[#f4f5f7] flex flex-col justify-between overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt="NOVA AITM CSE AIML brand construction grid"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#0d1015]/85 backdrop-blur-md border border-white/10 font-mono text-[10.5px] text-[#e8ebef]">
          <span>NOVA · 45° CONSTRUCTION GRID</span>
          <span className="text-[#8c95a1]">AITM CSE (AIML)</span>
        </div>
      </div>
    );
  }

  // Q-GRAPHY: Studio design system & modular web showcase
  if (project.visual === 'qgraphy') {
    return (
      <div className={`w-full h-full bg-[#111216] text-[#e8ebef] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#8c95a1]">
          <span className="inline-flex items-center gap-2 text-[#d4a373]">
            <span className="w-2 h-2 rounded-full bg-[#d4a373]" />
            STUDIO INTERNSHIP
          </span>
          <span>NOV 2025 — PRESENT</span>
        </div>

        <div className="my-auto py-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8c95a1] mb-2">
            SYSTEMS · WEB · AI PIPELINES
          </div>
          <div className="text-[34px] sm:text-[42px] font-semibold tracking-[-0.04em] leading-none text-[#f3efe8]">
            Q-GRAPHY
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'UI/UX', val: '15+ Modules' },
              { label: 'FRONTEND', val: 'Responsive' },
              { label: 'CREATIVE', val: 'AI Prompts' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2.5"
              >
                <div className="font-mono text-[9.5px] text-[#8c95a1]">{item.label}</div>
                <div className="text-[12.5px] font-medium text-[#e8ebef] mt-1">{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#8c95a1]">
          <span>DESIGN × DIGITAL PRODUCTS</span>
          <span className="text-[#e8ebef]">ACTIVE ROLE</span>
        </div>
      </div>
    );
  }

  // NOONLINE: Global timezone overlap matrix
  if (project.visual === 'noonline') {
    const cities = [
      { code: 'BLR', tz: 'IST +5:30', start: 46, width: 34, hour: '18:30', ok: true },
      { code: 'LDN', tz: 'GMT +0', start: 26, width: 34, hour: '13:00', ok: true },
      { code: 'NYC', tz: 'EST -5', start: 12, width: 34, hour: '08:00', ok: true },
      { code: 'TYO', tz: 'JST +9', start: 64, width: 28, hour: '22:00', ok: false },
    ];
    return (
      <div className={`w-full h-full bg-[#f5f2eb] text-[#171614] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#6b655c]">
          <span className="font-semibold text-[#171614]">NOONLINE // IANA OVERLAP</span>
          <span className="px-2 py-0.5 rounded bg-[#e07a5f]/15 text-[#b6492d] font-medium">
            DST DRIFT WATCH
          </span>
        </div>

        <div className="my-auto space-y-2.5 py-2">
          {cities.map((c) => (
            <div key={c.code} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="font-semibold">
                  {c.code} <span className="text-[#787166] font-normal">{c.tz}</span>
                </span>
                <span className={c.ok ? 'text-[#246a49] font-semibold' : 'text-[#b6492d] font-semibold'}>
                  {c.hour}
                </span>
              </div>
              <div className="h-3.5 rounded bg-[#e4dfd4] relative overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 rounded"
                  style={{
                    left: `${c.start}%`,
                    width: `${c.width}%`,
                    backgroundColor: c.ok ? '#1d2420' : '#c65d3f',
                  }}
                />
                <div className="absolute top-0 bottom-0 left-[44%] w-[2px] bg-[#b6492d]" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#171614]/12 pt-3 font-mono text-[10.5px] text-[#6b655c]">
          <span>FAIRNESS SCORE: 91/100</span>
          <span className="text-[#171614] font-semibold">EXPORT .ICS ↗</span>
        </div>
      </div>
    );
  }

  // CLAWBACK: Legal redline & contract trap dossier
  if (project.visual === 'clawback') {
    return (
      <div className={`w-full h-full bg-[#f7f4ee] text-[#181615] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#6e675f]">
          <span className="font-semibold text-[#181615]">CLAWBACK // TRAP AUDIT</span>
          <span className="px-2 py-0.5 rounded bg-[#d9483b]/15 text-[#b42c20] font-semibold">
            3 HIGH RISK
          </span>
        </div>

        <div className="my-auto space-y-2.5">
          <div className="rounded-lg border border-[#181615]/12 bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#b42c20] font-semibold">
              <span>§ 8.2 AUTO-RENEWAL LOCK-IN</span>
              <span>60-DAY NOTICE</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug text-[#3e3a36]">
              &ldquo;Agreement renews automatically for{' '}
              <span className="bg-[#f7d4cf] text-[#9b2219] px-1 rounded">
                12 additional months
              </span>{' '}
              unless written notice is received 60 days prior.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="rounded-lg bg-[#181615] text-[#f7f4ee] p-2.5">
              <div className="text-[9.5px] text-[#a39e96]">ANNUAL EXPOSURE</div>
              <div className="text-[16px] font-semibold mt-0.5">$4,800</div>
            </div>
            <div className="rounded-lg border border-[#181615]/15 bg-white p-2.5">
              <div className="text-[9.5px] text-[#6e675f]">PUSHBACK REDLINE</div>
              <div className="text-[12px] font-semibold text-[#236b47] mt-1">
                Ready to copy ✓
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#181615]/12 pt-3 font-mono text-[10.5px] text-[#6e675f]">
          <span>LEASES · SAAS TOS · NDAS</span>
          <span className="text-[#181615] font-semibold">DIFF ENGINE</span>
        </div>
      </div>
    );
  }

  // FRANKED: Live email domain spoofing & SPF 10-lookup auditor
  if (project.visual === 'franked') {
    return (
      <div className={`w-full h-full bg-[#101312] text-[#e8ece9] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#8b9890]">
          <span className="text-[#69c786] font-medium">FRANKED // DNS FORENSICS</span>
          <span>RFC 7208 · 5322</span>
        </div>

        <div className="my-auto space-y-3">
          <div className="rounded-lg bg-[#171d1a] border border-[#2a3831] p-3">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#9cb0a4]">SPF LOOKUP BUDGET</span>
              <span className="text-[#69c786] font-semibold">7 / 10 PASS</span>
            </div>
            <div className="mt-2 grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2.5 rounded-[2px]"
                  style={{
                    backgroundColor: i < 7 ? '#3ca360' : '#252e29',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[10.5px]">
            {[
              { k: 'DMARC', v: 'p=reject', ok: true },
              { k: 'DKIM', v: '2048-bit', ok: true },
              { k: 'MTA-STS', v: 'enforce', ok: true },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2.5"
              >
                <div className="text-[9.5px] text-[#8b9890]">{item.k}</div>
                <div className="text-[#69c786] font-medium mt-1">{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#8b9890]">
          <span>LIVE DOH RESOLVER</span>
          <span className="text-[#e8ece9]">HEADER HOPS ↗</span>
        </div>
      </div>
    );
  }

  // TRIPWIRE: GitHub Actions YAML AST & supply-chain attack paths
  if (project.visual === 'tripwire') {
    return (
      <div className={`w-full h-full bg-[#12110f] text-[#eee9df] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#9b9385]">
          <span className="text-[#e09f3e] font-medium">TRIPWIRE // YAML AST</span>
          <span>SARIF 2.1.0</span>
        </div>

        <div className="my-auto space-y-2.5 font-mono">
          <div className="rounded-lg bg-[#1b1915] border border-[#e09f3e]/30 p-3 text-[11px] space-y-1.5">
            <div className="text-[#e09f3e] text-[10px]">ATTACK PATH DETECTED</div>
            <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
              <span className="px-1.5 py-0.5 rounded bg-[#e5675c]/20 text-[#f39c93]">
                pull_request_target
              </span>
              <span className="text-[#787166]">→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#e09f3e]/20 text-[#f2c170]">
                unpinned @main
              </span>
              <span className="text-[#787166]">→</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#eee9df]">
                GITHUB_TOKEN
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-[#0c0b09] border border-white/[0.08] p-2.5 text-[10.5px] leading-relaxed">
            <div className="text-[#e5675c]">- uses: actions/checkout@v4</div>
            <div className="text-[#69c786]">+ uses: actions/checkout@b4ffde65</div>
            <div className="text-[#69c786]">+ permissions: contents: read</div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#9b9385]">
          <span>CI/CD SUPPLY CHAIN</span>
          <span className="text-[#eee9df]">AUTO-FIX DIFF</span>
        </div>
      </div>
    );
  }

  // FAULTLINE: Architecture-to-runtime drift & chaos twin
  if (project.visual === 'faultline') {
    return (
      <div className={`w-full h-full bg-[#101115] text-[#e8ebef] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#8c95a1]">
          <span className="text-[#d96b43] font-medium">FAULTLINE // CHAOS TWIN</span>
          <span>FASTAPI · PYTHON</span>
        </div>

        <div className="my-auto py-2">
          <div className="rounded-xl bg-[#16181f] border border-white/[0.08] p-3.5">
            <div className="grid grid-cols-3 gap-2 items-center font-mono text-[10.5px] text-center">
              <div className="rounded-md bg-white/[0.05] border border-white/10 py-2">
                api-gw
              </div>
              <div className="rounded-md bg-[#d96b43]/15 border border-[#d96b43]/40 text-[#f39b7b] py-2">
                auth-svc !
              </div>
              <div className="rounded-md bg-white/[0.05] border border-white/10 py-2">
                pg-primary
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px]">
              <span className="text-[#8c95a1]">CAUSAL DRIFT</span>
              <span className="text-[#f39b7b]">undeclared retry loop · +420ms</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#8c95a1]">
          <span>MULTI-AGENT FORENSICS</span>
          <span className="text-[#e8ebef]">COUNTERFACTUAL</span>
        </div>
      </div>
    );
  }

  // MANGENESIS: AI mining analytics & production forecasting
  if (project.visual === 'mangenesis') {
    const bars = [62, 74, 68, 41, 49, 78, 86, 82];
    return (
      <div className={`w-full h-full bg-[#13120e] text-[#efeadd] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#9b9380]">
          <span className="text-[#d4a64a] font-medium">MANGENESIS // ML FORECAST</span>
          <span>SCIKIT-LEARN</span>
        </div>

        <div className="my-auto space-y-3">
          <div className="flex items-end gap-2 h-24 px-2 pt-3 rounded-lg bg-[#1b1913] border border-white/[0.07]">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className="w-full rounded-t-[3px]"
                  style={{
                    height: `${h}%`,
                    backgroundColor: h < 55 ? '#c95b3c' : '#c89b3c',
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[10.5px] text-[#9b9380]">
            <span>ZONE B-04 · HIGH GRADE</span>
            <span className="text-[#d4a64a]">RAIN DELAY FACTOR -18%</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#9b9380]">
          <span>TEAM LEAD · PYTHON + REACT</span>
          <span className="text-[#efeadd]">EXPLORATION AI</span>
        </div>
      </div>
    );
  }

  // SIGNET: Homograph & Email Auth workbench
  if (project.visual === 'signet') {
    return (
      <div className={`w-full h-full bg-[#0e1314] text-[#e6eeef] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#839699]">
          <span className="text-[#52b788] font-medium">SIGNET // HOMOGRAPH CHECK</span>
          <span>IDN / PUNYCODE</span>
        </div>

        <div className="my-auto space-y-2.5 font-mono">
          <div className="rounded-lg bg-[#141c1e] border border-white/[0.08] p-3">
            <div className="text-[10px] text-[#839699]">UNICODE CONFUSABLE DETECTED</div>
            <div className="mt-1.5 text-[15px] text-[#e6eeef]">
              p<span className="text-[#e5675c] underline">а</span>ypal-secure.com
            </div>
            <div className="mt-1 text-[11px] text-[#e5675c]">
              punycode → xn--pypal-secure-7ve.com
            </div>
          </div>
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#52b788]/10 border border-[#52b788]/25 text-[11px] text-[#74c69d]">
            <span>RECURSIVE DNS TRACE</span>
            <span>VERDICT: SPOOF</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#839699]">
          <span>EMAIL AUTH WORKBENCH</span>
          <span className="text-[#e6eeef]">LIVE TOOL</span>
        </div>
      </div>
    );
  }

  // SECOND-LOOK: Zero-click URL inspector
  if (project.visual === 'second-look') {
    return (
      <div className={`w-full h-full bg-[#131210] text-[#edeae2] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#9a9488]">
          <span className="text-[#e9c46a] font-medium">SECOND-LOOK // ZERO-CLICK</span>
          <span>0 NETWORK HITS</span>
        </div>

        <div className="my-auto space-y-2.5 font-mono">
          <div className="rounded-lg bg-[#1c1a16] border border-white/[0.08] p-3 text-[11.5px] break-all leading-relaxed">
            <span className="text-[#8c95a1]">https://</span>
            <span className="text-[#e9c46a]">login.bank-verify.</span>
            <span className="text-[#e5675c] font-semibold">evil-host.xyz</span>
            <span className="text-[#8c95a1]">/auth?r=1</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10.5px]">
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2.5">
              <div className="text-[#9a9488] text-[9.5px]">REAL HOST</div>
              <div className="text-[#e5675c] mt-0.5">evil-host.xyz</div>
            </div>
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2.5">
              <div className="text-[#9a9488] text-[9.5px]">SUBDOMAIN TRAP</div>
              <div className="text-[#e9c46a] mt-0.5">Brand spoof</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#9a9488]">
          <span>LOCAL URL ANATOMY</span>
          <span className="text-[#edeae2]">INSPECT FIRST</span>
        </div>
      </div>
    );
  }

  // USE-FIRST: Privacy-first pantry tracker
  if (project.visual === 'use-first') {
    const items = [
      { name: 'Fresh Spinach', due: 'Today', tone: '#d9534f' },
      { name: 'Greek Yogurt', due: 'In 2 days', tone: '#d49a3a' },
      { name: 'Sourdough Loaf', due: 'In 4 days', tone: '#4f9d69' },
    ];
    return (
      <div className={`w-full h-full bg-[#f4f6f1] text-[#172019] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#5c6b60]">
          <span className="font-semibold text-[#172019]">USE-FIRST // PANTRY</span>
          <span>LOCAL-ONLY</span>
        </div>

        <div className="my-auto space-y-2">
          {items.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white border border-[#172019]/10"
            >
              <span className="text-[13px] font-medium">{item.name}</span>
              <span
                className="font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  color: item.tone,
                  backgroundColor: `${item.tone}18`,
                }}
              >
                {item.due}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#172019]/10 pt-3 font-mono text-[10.5px] text-[#5c6b60]">
          <span>ZERO SIGN-UP · OFFLINE</span>
          <span className="text-[#172019] font-semibold">SORTED BY URGENCY</span>
        </div>
      </div>
    );
  }

  // PACK-INDEX: Carry-on weight gauge
  if (project.visual === 'pack-index') {
    return (
      <div className={`w-full h-full bg-[#111418] text-[#e8edf2] ${pad} flex flex-col justify-between relative overflow-hidden`}>
        <div className="flex items-center justify-between font-mono text-[10.5px] text-[#8994a2]">
          <span className="text-[#e8edf2] font-medium">PACK-INDEX // CABIN SCALE</span>
          <span>LIMIT 7.0 KG</span>
        </div>

        <div className="my-auto space-y-3">
          <div>
            <div className="flex items-baseline justify-between font-mono">
              <span className="text-[28px] font-semibold tracking-tight text-[#e8edf2]">
                6.42 <span className="text-[13px] text-[#8994a2] font-normal">kg packed</span>
              </span>
              <span className="text-[11px] text-[#69c786]">0.58 kg left</span>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-white/[0.08] overflow-hidden">
              <div className="h-full w-[91%] rounded-full bg-[#e8edf2]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-[#b8c1cc]">
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 flex justify-between">
              <span>✓ Laptop</span>
              <span className="text-[#8994a2]">1.4 kg</span>
            </div>
            <div className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 flex justify-between">
              <span>✓ Apparel</span>
              <span className="text-[#8994a2]">2.8 kg</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#8994a2]">
          <span>PLANNED VS. PACKED</span>
          <span className="text-[#e8edf2]">CARRY-ON READY</span>
        </div>
      </div>
    );
  }

  // OWNLY 1.0: Privacy-first Python warranty & ownership vault
  return (
    <div className={`w-full h-full bg-[#111311] text-[#e8ece7] ${pad} flex flex-col justify-between relative overflow-hidden`}>
      <div className="flex items-center justify-between font-mono text-[10.5px] text-[#8c968b]">
        <span className="text-[#a3b18a] font-medium">OWNLY 1.0 // OWNERSHIP VAULT</span>
        <span>PYTHON</span>
      </div>

      <div className="my-auto space-y-2 font-mono text-[11px]">
        {[
          { item: 'Sony WH-1000XM5', status: 'Warranty · 248d left', ok: true },
          { item: 'Mechanical Keyboard', status: 'Return window · 5d left', ok: false },
          { item: 'USB-C Monitor', status: 'Receipt archived ✓', ok: true },
        ].map((row) => (
          <div
            key={row.item}
            className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08]"
          >
            <span className="text-[#e8ece7]">{row.item}</span>
            <span className={row.ok ? 'text-[#a3b18a]' : 'text-[#e9c46a]'}>{row.status}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-[#8c968b]">
        <span>LOCAL RECEIPT REGISTRY</span>
        <span className="text-[#e8ece7]">OPEN SOURCE</span>
      </div>
    </div>
  );
}
