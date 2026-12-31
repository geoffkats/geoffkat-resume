import { useState } from 'react';
import { Flag } from 'lucide-react';
import {
  ASSETS,
  EXPERIENCE,
  FOOTPRINT_MATRIX,
  PROFILE,
  SKILL_GROUPS,
  SKILL_TIMELINE,
  TIMELINE_STAMPS,
  type MilestoneStamp,
} from '../../data/cvData';
import {
  EdgePerforation,
  HelloNameSticker,
  InkStamp,
  PostageStamp,
  PowerUserStamp,
  SpreadKicker,
} from '../PassportEmblems';
import { SpreadShell } from './SpreadShell';

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 01 — IDENTITY & 6 YEARS STAMPED (mirrors reference passport-7)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread01Identity({
  onSelectStamp,
  onCopy,
}: {
  onSelectStamp: (stamp: MilestoneStamp) => void;
  onCopy: (text: string, label: string) => void;
}) {
  return (
    <SpreadShell
      peekBottomTab
      left={
        <div className="flex h-full flex-col justify-between gap-4">
          <SpreadKicker num="01" label="YOUR RECORD" />

          <div className="flex flex-col sm:flex-row items-start gap-5 mt-1">
            {/* Passport ID portrait with coral offset shadow */}
            <div className="relative shrink-0">
              <div
                className="absolute -bottom-2 -right-2 h-full w-full bg-[#ee6f6e]"
                aria-hidden="true"
              />
              <div className="relative h-48 w-36 sm:h-52 sm:w-40 overflow-hidden bg-[#4255f5]">
                <img
                  src={ASSETS.portraitPhoto}
                  alt="Portrait of Kato Geoffrey Muwanguzi"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Key stats next to portrait */}
            <div className="flex flex-1 flex-col gap-3 pt-1">
              <div>
                <div className="font-mono text-[9px] font-bold tracking-[0.15em] text-[#1b1b19]/60 uppercase">
                  Years Shipping
                </div>
                <div className="font-display text-4xl font-extrabold leading-none text-[#3d51ec] tabular-nums">
                  {PROFILE.yearsActive}+
                </div>
              </div>
              <div className="h-px w-full bg-[#1b1b19]/15" />
              <div>
                <div className="font-mono text-[9px] font-bold tracking-[0.15em] text-[#1b1b19]/60 uppercase">
                  Live Systems
                </div>
                <div className="font-display text-4xl font-extrabold leading-none text-[#1b1b19] tabular-nums">
                  {PROFILE.liveSystemCount}
                </div>
              </div>
              <div className="h-px w-full bg-[#1b1b19]/15" />
              <div>
                <div className="font-mono text-[9px] font-bold tracking-[0.15em] text-[#1b1b19]/60 uppercase">
                  Public Repos
                </div>
                <div className="font-display text-3xl font-extrabold leading-none text-[#1b1b19] tabular-nums">
                  {PROFILE.repoCount}
                </div>
              </div>
            </div>
          </div>

          {/* Bold coral-shadowed name header matching reference */}
          <div className="mt-1">
            <h2
              className="font-display text-2xl sm:text-[29px] font-extrabold leading-tight tracking-wide text-[#3d51ec] uppercase"
              style={{ textShadow: '1.5px 1.5px 0 #ee6f6e' }}
            >
              {PROFILE.displayName} ({PROFILE.handle})
            </h2>
            <p className="mt-1 font-serif text-[13px] leading-snug text-[#1b1b19]/80">
              Senior Full-Stack & Python Backend Engineer · {PROFILE.location}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[9.5px] text-[#3d51ec]">
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied')}
                className="cursor-pointer underline decoration-[#3d51ec]/40 underline-offset-2 hover:text-[#1b1b19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
              >
                {PROFILE.email}
              </button>
              <span className="text-[#1b1b19]/30">·</span>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'Phone copied')}
                className="cursor-pointer underline decoration-[#3d51ec]/40 underline-offset-2 hover:text-[#1b1b19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
              >
                {PROFILE.phone}
              </button>
            </div>
          </div>

          {/* Authentic Passport MRZ Strip */}
          <div className="rounded-[4px] bg-[#e5e0d4] px-3 py-2.5 font-mono text-[8.5px] sm:text-[9.5px] leading-[1.6] tracking-[0.06em] text-[#1b1b19]/80 select-all">
            <div>P&lt;UGA&lt;KATO&lt;&lt;GEOFFREY&lt;MUWANGUZI&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
            <div>DEV2021&lt;&lt;6YR&lt;&lt;11SYS&lt;&lt;ENTEBBE&lt;&lt;36REPOS&lt;&lt;&lt;&lt;26</div>
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div>
            <h2 className="font-display text-3xl sm:text-[38px] font-extrabold leading-[0.95] tracking-tight text-[#1b1b19] uppercase">
              6 Years, Stamped
            </h2>
            <p className="mt-2 max-w-[310px] font-serif text-[13.5px] leading-snug text-[#1b1b19]/82">
              Continuous production engineering from 2021 to present through Synthilogic Enterprise.
            </p>
          </div>

          {/* 4×3 grid of interactive circular visa milestone stamps */}
          <div className="my-3 grid grid-cols-4 gap-2.5 sm:gap-3 pr-2 sm:pr-5">
            {TIMELINE_STAMPS.map((stamp) => (
              <div key={stamp.id} className="flex justify-center">
                <InkStamp
                  top={stamp.top}
                  bottom={stamp.bottom}
                  variant={stamp.highlight ? 'filled' : 'cobalt'}
                  muted={stamp.muted}
                  active={stamp.highlight}
                  title={`Inspect ${stamp.top} ${stamp.bottom}`}
                  onClick={() => onSelectStamp(stamp)}
                />
              </div>
            ))}
          </div>

          <div className="relative flex items-end justify-between gap-2 pt-1">
            <p className="max-w-[190px] font-serif text-[13px] leading-snug text-[#3d51ec]">
              Tap any circular visa stamp to read the milestone behind it.
            </p>
            <div className="-mb-3 -mr-2 sm:-mr-1 shrink-0">
              <HelloNameSticker name="KATO" subtitle="ENGINEER · 2021–2026" />
            </div>
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 02 — 11 LIVE PRODUCTION SYSTEMS + FOLD-OUT MATRIX (passport-8)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread02Systems({
  onJumpTo,
}: {
  onJumpTo: (spread: number) => void;
}) {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);
  const activeNote =
    FOOTPRINT_MATRIX.find((r) => r.year === hoveredYear)?.note ??
    'Hover a year row to trace production delivery milestones.';

  return (
    <SpreadShell
      leftBg="bg-[#ee6f6e]"
      rightBg="bg-[#ee6f6e]"
      leftSpeckle="paper-speckle-dark"
      rightSpeckle="paper-speckle-dark"
      peekBottomTab
      left={
        <div className="flex h-full flex-col justify-between">
          <SpreadKicker num="02" label="WHAT YOU BUILT" />

          <div className="my-auto flex flex-col">
            <div className="font-display text-[170px] sm:text-[210px] font-extrabold leading-[0.82] tracking-[-0.04em] text-[#1c1a18] tabular-nums select-none">
              {PROFILE.liveSystemCount}
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-[32px] leading-tight text-[#1c1a18]">
              live production systems.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onJumpTo(7)}
            className="w-fit cursor-pointer font-mono text-[10px] font-bold tracking-[0.14em] text-[#1c1a18]/85 underline underline-offset-4 hover:text-[#1c1a18] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1a18]"
          >
            Inspect all 11 live URLs →
          </button>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" dark />

          <div className="pt-8 md:pt-14">
            <div className="h-px w-full bg-[#1c1a18]/45" />
            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <div className="font-display text-[76px] sm:text-[90px] font-light leading-none tracking-tight text-[#1c1a18] tabular-nums">
                  {PROFILE.repoCount}
                </div>
                <div className="mt-1 font-serif text-lg text-[#1c1a18]/90">
                  public repositories
                </div>
              </div>
              <div className="pb-2 pr-4 font-serif text-sm italic text-[#1c1a18]/80 text-right">
                Laravel · Python · React
                <br />
                APIs · Payments · ML
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#1c1a18]/25 pt-4 font-mono text-[9.5px] text-[#1c1a18]/85">
            <div>
              <div className="opacity-65">LMS & EDU</div>
              <div className="font-bold">3 LIVE PORTALS</div>
            </div>
            <div>
              <div className="opacity-65">HR & FINANCE</div>
              <div className="font-bold">2 PAYROLL SUITES</div>
            </div>
            <div>
              <div className="opacity-65">MINISTRY ECOSYSTEM</div>
              <div className="font-bold">4 SHARED SITES</div>
            </div>
            <div>
              <div className="opacity-65">COMMERCE & CORP</div>
              <div className="font-bold">3 PLATFORMS</div>
            </div>
          </div>

          <div className="flex items-end justify-end pr-4 pt-3">
            <PowerUserStamp />
          </div>
        </div>
      }
      foldOutRight={
        <div className="hidden lg:flex -ml-2 z-0 w-[196px] shrink-0 flex-col justify-between rounded-r-[18px] bg-[#dedad2] paper-grain p-4 pl-5 shadow-[0_20px_50px_rgba(6,18,11,0.45)] my-2">
          <div>
            <div className="flex items-center justify-between font-mono text-[9px] font-bold tracking-wider text-[#1b1b19]/80">
              <span>2021–26</span>
              <span>LOG</span>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              {FOOTPRINT_MATRIX.map((row) => (
                <div
                  key={row.year}
                  onMouseEnter={() => setHoveredYear(row.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                  className="flex items-center gap-2 cursor-default"
                >
                  <span className="w-7 font-mono text-[9px] font-bold text-[#1b1b19]/80">
                    {row.year}
                  </span>
                  <div className="grid flex-1 grid-cols-12 gap-[2px]">
                    {row.cells.map((v, i) => (
                      <span
                        key={i}
                        className="h-4 rounded-[1px] transition-colors"
                        style={{
                          backgroundColor:
                            v === 0
                              ? 'rgba(27,27,25,0.08)'
                              : v === 1
                                ? 'rgba(27,27,25,0.28)'
                                : v === 2
                                  ? 'rgba(27,27,25,0.52)'
                                  : v === 3
                                    ? 'rgba(27,27,25,0.78)'
                                    : '#1b1b19',
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#1b1b19]/15 pt-2.5">
            <p className="min-h-[34px] font-serif text-[10.5px] leading-snug text-[#1b1b19]/80">
              {activeNote}
            </p>
            <div className="mt-2 flex items-center justify-between font-mono text-[7.5px] text-[#1b1b19]/60">
              <span className="flex items-center gap-1">
                LESS
                <span className="inline-block h-2 w-1.5 bg-[#1b1b19]/15" />
                <span className="inline-block h-2 w-1.5 bg-[#1b1b19]/45" />
                <span className="inline-block h-2 w-1.5 bg-[#1b1b19]" />
                MORE
              </span>
              <span>6 YRS</span>
            </div>
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 03 — VELOCITY, OWNERSHIP & RELIABILITY TICKET (mirrors passport-1)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread03WithTrack() {
  const [track, setTrack] = useState<'lms' | 'maids' | 'ml'>('lms');

  const cfg = {
    lms: {
      badge: '132 LESSONS',
      left: 'Every lesson tracked on CodeCamp...',
      right: '132 lessons, 14 courses, 200+ learners.',
      pct: 68,
      labels: ['0', '35', '70', '105', '140', 'FINISH'],
    },
    maids: {
      badge: '70% FASTER',
      left: 'Manual onboarding replaced by APIs...',
      right: '70% less processing time on Royal Maids Hub.',
      pct: 70,
      labels: ['0%', '20%', '40%', '60%', '80%', '100%'],
    },
    ml: {
      badge: '71% RF ACC',
      left: 'Filtered noise & restored gene features...',
      right: '71% Random Forest accuracy on SignalForge.',
      pct: 71,
      labels: ['0%', '20%', '40%', '60%', '80%', '100%'],
    },
  }[track];

  return (
    <div className="relative w-full">
      <SpreadShell
        peekBottomTab
        left={
          <div className="flex h-full flex-col justify-between pb-24 md:pb-28">
            <SpreadKicker num="03" label="HOW YOU BUILT IT" />

            <div className="my-auto space-y-6 pt-3">
              <div>
                <div className="font-display text-[84px] sm:text-[106px] font-light leading-[0.86] tracking-tight text-[#4356f4] tabular-nums">
                  ~70%
                </div>
                <p className="mt-1 font-serif text-xl sm:text-2xl text-[#1b1b19]">
                  faster worker onboarding.
                </p>
                <p className="mt-1 font-mono text-[9px] text-[#1b1b19]/60 uppercase tracking-wider">
                  Royal Maids Hub · MTN MoMo, Airtel & Flutterwave
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="font-display text-[64px] sm:text-[74px] font-extrabold leading-none text-[#4356f4] tabular-nums">
                  40%
                </div>
                <div className="font-serif text-base sm:text-lg leading-snug text-[#1b1b19]">
                  less admin overhead on
                  <br />
                  Code Academy LMS.
                </div>
              </div>
            </div>
          </div>
        }
        right={
          <div className="relative flex h-full flex-col justify-between pb-24 md:pb-28">
            <EdgePerforation text="GEOFFKATS" />

            <div className="my-auto flex items-center justify-center py-4 md:pr-5">
              <div className="w-full max-w-[330px] rotate-[-2.5deg] overflow-hidden rounded-[12px] bg-[#f8f5ee] shadow-[0_14px_34px_rgba(27,27,25,0.16)] border border-[#1b1b19]/8">
                <div className="bg-[#71cfa8] px-4 py-2.5 text-center">
                  <span className="font-display text-sm font-extrabold tracking-[0.08em] text-[#16201c] uppercase">
                    Production Reliability · 2021–2026
                  </span>
                </div>
                <div className="px-5 py-6 text-center">
                  <div className="font-display text-[62px] sm:text-[74px] font-extrabold leading-none tracking-tight text-[#1a1a18] tabular-nums">
                    99.5%+
                  </div>
                  <div className="mt-2 font-mono text-[9.5px] font-bold tracking-[0.2em] text-[#1b1b19]/70 uppercase">
                    Linux / Nginx Uptime
                  </div>
                  <div className="my-4 border-t border-dashed border-[#1b1b19]/20" />
                  <div className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#3d51ec] uppercase">
                    200+ Learners · 14 Courses · 132 Lessons
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 md:pr-5">
              {([
                ['lms', 'LMS Lessons'],
                ['maids', 'Onboarding'],
                ['ml', 'SignalForge ML'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTrack(key)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec] ${
                    track === key
                      ? 'bg-[#1b1b19] text-[#f2eee5]'
                      : 'bg-[#1b1b19]/8 text-[#1b1b19]/75 hover:bg-[#1b1b19]/15'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* Full-width mint milestone track overlaid across bottom of both pages (mirrors passport-1) */}
      <div className="pointer-events-none hidden md:block absolute bottom-8 inset-x-0 z-20 mx-auto w-full max-w-[920px] px-10">
        <div className="relative h-14 w-full">
          {/* Marker pill above progress end */}
          <div
            className="absolute -top-7 flex flex-col items-center -translate-x-1/2 transition-all duration-300"
            style={{ left: `${cfg.pct}%` }}
          >
            <span className="rounded-full bg-[#1b1b19] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#f2eee5] whitespace-nowrap">
              {cfg.badge}
            </span>
            <span className="mt-0.5 h-0 w-0 border-x-4 border-t-4 border-x-transparent border-t-[#1b1b19]" />
          </div>

          {/* Checkered flag at finish */}
          <div className="absolute -top-7 right-0 text-[#1b1b19]">
            <Flag className="h-5 w-5 fill-[#1b1b19]" />
          </div>

          {/* Dashed full track */}
          <div className="relative flex h-12 w-full items-center overflow-hidden rounded-full border border-dashed border-[#1b1b19]/50">
            {/* Mint filled bar */}
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#71cfa8]/92 transition-all duration-300"
              style={{ width: `${cfg.pct}%` }}
            />
            <div className="relative z-10 flex w-full items-center justify-between px-5 font-serif text-[12.5px] text-[#16201c]">
              <span>{cfg.left}</span>
              <span className="font-semibold">{cfg.right}</span>
            </div>
          </div>

          {/* Ruler ticks beneath bar */}
          <div className="mt-1.5 flex justify-between px-2 font-mono text-[8.5px] text-[#1b1b19]/65">
            {cfg.labels.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 04 — CORE STACK & POSTAGE STAMPS (mirrors passport-2)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread04Stack() {
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const visibleGroups =
    selectedGroup === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === selectedGroup);

  return (
    <SpreadShell
      leftBg="bg-[#f2ce4e]"
      rightBg="bg-[#f2eee5]"
      leftSpeckle="paper-speckle-dark"
      peekBottomTab
      left={
        <div className="flex h-full flex-col justify-between">
          <SpreadKicker num="04" label="WHAT IT TOOK" />

          <div className="my-auto py-3">
            <div className="font-display text-[124px] sm:text-[148px] font-extrabold leading-[0.82] tracking-tight text-[#1b1b19] tabular-nums">
              6+
            </div>
            <p className="mt-2 max-w-[300px] font-serif text-[17px] leading-snug text-[#1b1b19]">
              core languages & frameworks shipping 11 live production platforms since 2021.
            </p>

            {/* Shelf of 11 dark book spines symbolizing the 11 live platforms (mirrors Moby-Dick shelf) */}
            <div className="mt-4 flex items-end gap-[4px] border-b-[2px] border-[#1b1b19] pb-[2px] max-w-[290px]">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="h-9 w-[11px] rounded-t-[1px] bg-[#1b1b19] flex flex-col justify-between py-1 px-[2px]"
                  aria-hidden="true"
                >
                  <div className="h-[1px] bg-[#f2ce4e]/75" />
                  <div className="h-[1px] bg-[#f2ce4e]/75" />
                </div>
              ))}
              <div
                className="ml-1 h-9 w-[11px] rotate-[12deg] origin-bottom-left rounded-t-[1px] bg-[#1b1b19] flex flex-col justify-between py-1 px-[2px]"
                aria-hidden="true"
              >
                <div className="h-[1px] bg-[#f2ce4e]/75" />
                <div className="h-[1px] bg-[#f2ce4e]/75" />
              </div>
            </div>
            <div className="mt-1 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#1b1b19]/70 uppercase">
              11 Production Platforms on the Shelf
            </div>
          </div>

          <div className="space-y-2 border-t border-[#1b1b19]/20 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', ...SKILL_GROUPS.map((g) => g.title)].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedGroup(t)}
                  className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[8.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1b19] ${
                    selectedGroup === t
                      ? 'bg-[#1b1b19] text-[#f2ce4e]'
                      : 'bg-[#1b1b19]/10 text-[#1b1b19]/80 hover:bg-[#1b1b19]/20'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="max-h-[92px] overflow-y-auto passport-scroll pr-1 font-serif text-[11.5px] leading-snug text-[#1b1b19]/85 space-y-1">
              {visibleGroups.map((g) => (
                <div key={g.title}>
                  <span className="font-display text-xs font-bold uppercase tracking-wide">
                    {g.title}:{' '}
                  </span>
                  {g.items.join(' · ')}
                </div>
              ))}
            </div>
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div>
            <h2 className="font-serif text-2xl sm:text-[28px] leading-tight text-[#1b1b19]">
              Core stack you wield.
            </h2>
            <p className="mt-1 font-mono text-[9px] font-bold tracking-[0.16em] text-[#1b1b19]/65 uppercase">
              And when each entered production
            </p>

            {/* Year axis 21–26 */}
            <div className="mt-4 grid grid-cols-6 border-b border-[#1b1b19] pb-1.5 text-center font-mono text-[10px] font-bold text-[#1b1b19]/80 md:pr-5">
              {['21', '22', '23', '24', '25', '26'].map((y) => (
                <span key={y}>{y}</span>
              ))}
            </div>
          </div>

          {/* 5 vintage postage stamps with horizontal ochre progress tracks */}
          <div className="my-auto flex flex-col gap-3 py-3 md:pr-5">
            {SKILL_TIMELINE.map((item, idx) => {
              const leftOffsetPct = item.startYearIdx * 13;
              const tilt = idx % 2 === 0 ? '-rotate-[3deg]' : 'rotate-[2.5deg]';
              return (
                <div key={item.id} className="relative flex items-center h-[68px]">
                  {/* Ochre continuous track */}
                  <div
                    className="absolute right-0 top-1/2 -translate-y-1/2 h-3.5 rounded-r-full bg-[#e8cb52]"
                    style={{ left: `${leftOffsetPct + 12}%` }}
                  />
                  {/* Tilted postage stamp positioned at start year */}
                  <div
                    className={`relative z-10 ${tilt} transition-transform duration-150 hover:rotate-0 hover:scale-105`}
                    style={{ marginLeft: `${leftOffsetPct}%` }}
                    title={`${item.label} — ${item.sublabel}`}
                  >
                    <PostageStamp item={item} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      }
      stickerRight={
        <div
          className="pointer-events-none hidden xl:flex -ml-10 self-center z-30 rotate-[7deg] flex-col items-center select-none"
          aria-hidden="true"
        >
          <div className="relative rounded-2xl border-[4px] border-[#e8e4da] bg-[#f5f2ec] p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.3)]">
            <div className="rounded-t-lg bg-[#1b1b19] px-2 py-0.5 text-center font-mono text-[7px] font-bold tracking-wider text-[#f2ce4e]">
              ≈ 36 REPOS
            </div>
            <img
              src={ASSETS.stickerBadge}
              alt=""
              referrerPolicy="no-referrer"
              className="h-24 w-24 object-cover"
            />
            <div className="rounded-b-lg bg-[#1b1b19] px-2 py-0.5 text-center font-mono text-[7px] font-bold tracking-wider text-[#f2eee5]">
              FULL-STACK
            </div>
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 05 — EXPERIENCE PART I + RADIAL ARCHITECTURE (mirrors passport-3)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread05ExperienceOne() {
  const partOne = EXPERIENCE.slice(0, 3); // Synthilogic, Christos Rhema, Akaat
  const domains = [
    { label: 'APIs', val: 92 },
    { label: 'Auth/RBAC', val: 85 },
    { label: 'Payments', val: 88 },
    { label: 'LMS', val: 90 },
    { label: 'Payroll', val: 86 },
    { label: 'Accounting', val: 80 },
    { label: 'CMS', val: 84 },
    { label: 'DevOps', val: 78 },
  ];

  return (
    <SpreadShell
      leftBg="bg-[#f2eee5]"
      rightBg="bg-[#3d51ec]"
      rightSpeckle="paper-speckle-dark"
      left={
        <div className="flex h-full flex-col justify-between">
          <div>
            <SpreadKicker num="05" label="EXPERIENCE I" />
            <h2 className="mt-2 font-serif text-2xl sm:text-[26px] leading-tight text-[#1b1b19]">
              Founder practice &amp; enterprise systems.
            </h2>
          </div>

          <div className="my-3 flex flex-1 flex-col justify-center gap-4 overflow-y-auto passport-scroll pr-1">
            {partOne.map((exp, idx) => (
              <div
                key={exp.id}
                className={`${idx > 0 ? 'border-t border-[#1b1b19]/15 pt-3.5' : ''}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-[#1b1b19] leading-none">
                    {exp.organization}
                  </h3>
                  <span className="font-mono text-[9px] font-bold text-[#3d51ec]">
                    {exp.period}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[9px] text-[#1b1b19]/65">
                  {exp.role} · {exp.kind} · {exp.location}
                </div>
                <ul className="mt-1.5 space-y-1 font-serif text-[12px] leading-[1.42] text-[#1b1b19]/88">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#1b1b19]/55">
            Continued on Spread Nº 06 →
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between text-white">
          <EdgePerforation text="GEOFFKATS" dark />

          <div>
            <p className="font-serif text-sm text-white/90">Full-lifecycle delivery</p>
            <h2 className="font-serif text-4xl sm:text-[46px] font-medium leading-[0.98] text-white mt-0.5">
              Schema to
              <br />
              <span className="text-[#f2ce4e]">Linux ops.</span>
            </h2>
          </div>

          {/* Radial sunburst ownership chart inspired by screenshot 3 */}
          <div className="my-auto flex flex-col items-center justify-center py-2">
            <svg viewBox="0 0 260 260" className="h-56 w-56 sm:h-64 sm:w-64" aria-label="Core engineering domains radial chart">
              {/* Outer subtle dashed ring */}
              <circle
                cx="130"
                cy="130"
                r="108"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              {domains.map((d, i) => {
                const startAngle = (i * 45 - 90) * (Math.PI / 180);
                const endAngle = ((i + 1) * 45 - 98) * (Math.PI / 180);
                const innerR = 46;
                const outerR = innerR + (d.val / 100) * 62;
                const x1 = 130 + innerR * Math.cos(startAngle);
                const y1 = 130 + innerR * Math.sin(startAngle);
                const x2 = 130 + outerR * Math.cos(startAngle);
                const y2 = 130 + outerR * Math.sin(startAngle);
                const x3 = 130 + outerR * Math.cos(endAngle);
                const y3 = 130 + outerR * Math.sin(endAngle);
                const x4 = 130 + innerR * Math.cos(endAngle);
                const y4 = 130 + innerR * Math.sin(endAngle);
                const midAngle = (startAngle + endAngle) / 2;
                const lx = 130 + 114 * Math.cos(midAngle);
                const ly = 130 + 114 * Math.sin(midAngle);
                const isAccent = i === 0 || i === 2 || i === 4;

                return (
                  <g key={d.label}>
                    <path
                      d={`M ${x1} ${y1} L ${x2} ${y2} A ${outerR} ${outerR} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerR} ${innerR} 0 0 0 ${x1} ${y1} Z`}
                      fill={isAccent ? '#f2ce4e' : 'rgba(255,255,255,0.28)'}
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isAccent ? '#f2ce4e' : 'rgba(255,255,255,0.82)'}
                      fontSize="8.5"
                      fontFamily="Space Mono, monospace"
                      fontWeight="700"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
              <circle cx="130" cy="130" r="42" fill="#2f42d4" />
              <text
                x="130"
                y="124"
                textAnchor="middle"
                fill="rgba(255,255,255,0.72)"
                fontSize="7.5"
                fontFamily="Space Mono, monospace"
              >
                CORE FOCUS
              </text>
              <text
                x="130"
                y="141"
                textAnchor="middle"
                fill="#f2ce4e"
                fontSize="16"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="800"
              >
                2021–2026
              </text>
            </svg>
          </div>

          <p className="font-mono text-[9.5px] tracking-[0.12em] text-white/80 uppercase text-center md:pr-5">
            MTN MoMo · Airtel Money · Flutterwave · RBAC · Audit Logs
          </p>
        </div>
      }
    />
  );
}
