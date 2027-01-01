import { useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Printer } from 'lucide-react';
import {
  ASSETS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PRODUCTION_SYSTEMS,
  PROFILE,
  PROJECTS,
  type ProjectItem,
  type SystemCategory,
  type ProductionSystem,
} from '../../data/cvData';
import {
  EdgePerforation,
  EntebbePostcard,
  GoldSeal,
  InkStamp,
  SpreadKicker,
} from '../PassportEmblems';
import { SpreadShell } from './SpreadShell';

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 06 — EXPERIENCE PART II + ENTEBBE POSTCARD (mirrors passport-3)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread06ExperienceTwo() {
  const partTwo = EXPERIENCE.slice(3); // Code Academy, Royal Maids, Click Glam, Buheeri
  const weekBars = [
    { day: '21', h: 28, active: false },
    { day: '22', h: 36, active: false },
    { day: '23', h: 48, active: false },
    { day: '24', h: 88, active: true },
    { day: '25', h: 78, active: false },
    { day: '26', h: 96, active: true },
  ];

  return (
    <SpreadShell
      leftBg="bg-[#3d51ec]"
      rightBg="bg-[#f2eee5]"
      leftSpeckle="paper-speckle-dark"
      left={
        <div className="flex h-full flex-col justify-between text-white">
          <SpreadKicker num="06" label="EXPERIENCE II" light />

          <div>
            <p className="font-serif text-sm text-white/90">Built for East Africa</p>
            <h2 className="font-serif text-3xl sm:text-[42px] font-medium leading-[1.02]">
              Shipping where
              <br />
              <span className="text-[#f2ce4e]">people work.</span>
            </h2>
          </div>

          <div className="relative my-2 flex items-center gap-4">
            <EntebbePostcard />
            <div className="space-y-2">
              <div className="font-display text-6xl font-extrabold leading-none text-[#f2ce4e] tabular-nums">
                5
              </div>
              <div className="font-serif text-sm leading-snug text-white/90">
                client ecosystems
                <br />
                active across Kampala
                <br />
                &amp; Entebbe.
              </div>
            </div>
          </div>

          {/* Mini shipping cadence chart matching screenshot 3 bar graph */}
          <div className="pt-2">
            <div className="mb-2 font-mono text-[8.5px] font-bold tracking-[0.16em] text-white/75 uppercase">
              Production Delivery Cadence · 2021–2026
            </div>
            <div className="flex items-end justify-between gap-2 border-b border-white/35 pb-1 h-20">
              {weekBars.map((b) => (
                <div key={b.day} className="flex flex-1 flex-col items-center justify-end h-full">
                  <div
                    className={`w-full rounded-t-[2px] ${
                      b.active ? 'bg-[#f2ce4e]' : 'bg-white/35'
                    }`}
                    style={{ height: `${b.h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-1 flex justify-between font-mono text-[8px] text-white/75">
              {weekBars.map((b) => (
                <span
                  key={b.day}
                  className={`flex-1 text-center ${b.active ? 'font-bold text-[#f2ce4e]' : ''}`}
                >
                  '{b.day}
                </span>
              ))}
            </div>
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div className="flex flex-1 flex-col justify-between gap-2.5 overflow-y-auto passport-scroll pr-1 md:pr-5">
            {partTwo.map((exp, idx) => (
              <div
                key={exp.id}
                className={`${idx > 0 ? 'border-t border-[#1b1b19]/15 pt-2.5' : ''}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <h3 className="font-display text-[17px] font-extrabold tracking-tight text-[#1b1b19] leading-none">
                    {exp.organization}
                    {exp.formerly && (
                      <span className="ml-1.5 font-serif text-[10px] font-normal italic text-[#1b1b19]/60">
                        ({exp.formerly})
                      </span>
                    )}
                  </h3>
                  <span className="font-mono text-[8.5px] font-bold text-[#3d51ec]">
                    {exp.period}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[8.5px] text-[#1b1b19]/62">
                  {exp.role} · {exp.location}
                </div>
                <ul className="mt-1 space-y-0.5 font-serif text-[11px] leading-[1.36] text-[#1b1b19]/88">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#1b1b19]/15 pt-2 md:pr-5">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#1b1b19]/65">
              Daily Shipper · Synthilogic
            </span>
            <InkStamp top="LIVE" bottom="OPS 99.5%" variant="charcoal" size="sm" />
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 07 — LIVE PRODUCTION DIRECTORY (ALL 11 URLS)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread07Production({
  onSelectSystem,
}: {
  onSelectSystem: (sys: ProductionSystem) => void;
}) {
  const categories: SystemCategory[] = [
    'All',
    'LMS',
    'HR & Finance',
    'Marketplaces',
    'Ministry',
    'Corporate',
  ];
  const [filter, setFilter] = useState<SystemCategory>('All');

  const filtered =
    filter === 'All'
      ? PRODUCTION_SYSTEMS
      : PRODUCTION_SYSTEMS.filter((s) => s.category === filter);

  const leftList = filtered.slice(0, Math.ceil(filtered.length / 2));
  const rightList = filtered.slice(Math.ceil(filtered.length / 2));

  const renderRow = (sys: ProductionSystem) => (
    <button
      key={sys.id}
      type="button"
      onClick={() => onSelectSystem(sys)}
      className="group w-full cursor-pointer border-b border-[#1b1b19]/15 py-2.5 text-left transition-colors hover:bg-[#1b1b19]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec] px-1 rounded-sm"
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-display text-[17px] font-extrabold text-[#1b1b19] leading-none group-hover:text-[#3d51ec]">
          {sys.name}
        </span>
        <span className="flex items-center gap-1 font-mono text-[8.5px] text-[#3d51ec] shrink-0">
          {sys.year}
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
      <div className="mt-0.5 font-mono text-[9px] text-[#1b1b19]/60 truncate">
        {sys.displayUrl} · {sys.category}
      </div>
      <p className="mt-1 font-serif text-[11.5px] leading-snug text-[#1b1b19]/85">
        {sys.summary}
      </p>
    </button>
  );

  return (
    <SpreadShell
      left={
        <div className="flex h-full flex-col justify-between">
          <div>
            <SpreadKicker num="07" label="LIVE PRODUCTION" />
            <h2 className="mt-2 font-serif text-2xl sm:text-[26px] leading-tight text-[#1b1b19]">
              Eleven systems running in production.
            </h2>

            {/* Functional category filter buttons */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-md px-2 py-1 font-mono text-[8.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec] ${
                    filter === cat
                      ? 'bg-[#1b1b19] text-[#f2eee5]'
                      : 'bg-[#1b1b19]/8 text-[#1b1b19]/75 hover:bg-[#1b1b19]/16'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="my-2 flex-1 overflow-y-auto passport-scroll pr-1">
            {leftList.map(renderRow)}
          </div>

          <div className="font-mono text-[8.5px] text-[#1b1b19]/60 uppercase tracking-wider">
            Showing {filtered.length} of {PRODUCTION_SYSTEMS.length} · Click any entry to inspect
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div className="flex-1 overflow-y-auto passport-scroll pr-1 md:pr-5">
            {rightList.length > 0 ? (
              rightList.map(renderRow)
            ) : (
              <div className="flex h-40 items-center justify-center font-serif text-sm italic text-[#1b1b19]/60">
                All matching systems shown on the left page.
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#1b1b19]/15 pt-3 md:pr-5">
            <div>
              <div className="font-display text-2xl font-extrabold text-[#1b1b19] leading-none tabular-nums">
                11 / 11
              </div>
              <div className="font-mono text-[8.5px] uppercase tracking-wider text-[#1b1b19]/60">
                Live URLs Verified in CV
              </div>
            </div>
            <InkStamp top="LIVE" bottom="PROD 2026" variant="red" size="md" />
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 08 — PYTHON, AI & ENGINEERING PROJECTS
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread08Projects({
  onSelectProject,
}: {
  onSelectProject: (p: ProjectItem) => void;
}) {
  const featured = PROJECTS[0]; // SignalForge
  const others = PROJECTS.slice(1);

  return (
    <SpreadShell
      leftBg="bg-[#71cfa8]"
      rightBg="bg-[#f2eee5]"
      leftSpeckle="paper-speckle-dark"
      left={
        <div className="flex h-full flex-col justify-between text-[#13201b]">
          <SpreadKicker num="08" label="PROJECTS & ML" />

          <div className="my-auto py-2">
            <div className="font-mono text-[9px] font-bold tracking-[0.16em] uppercase opacity-75">
              Featured Python / AI Service
            </div>
            <h2 className="mt-1 font-display text-5xl sm:text-[56px] font-extrabold leading-[0.9] tracking-tight">
              {featured.name}
            </h2>
            <p className="mt-1.5 font-serif text-[15px] italic leading-snug opacity-90">
              {featured.subtitle}
            </p>

            {/* Giant RF accuracy metric */}
            <div className="mt-5 flex items-baseline gap-3 border-y border-[#13201b]/25 py-3">
              <span className="font-display text-[68px] font-extrabold leading-none tabular-nums">
                71%
              </span>
              <span className="font-serif text-sm leading-snug">
                Random Forest accuracy
                <br />
                after noise filtering &amp;
                <br />
                gene feature restoration.
              </span>
            </div>

            <p className="mt-3 font-serif text-[12.5px] leading-relaxed">
              {featured.description}
            </p>

            <div className="mt-2 font-mono text-[9px] font-bold opacity-80">
              {featured.stack.join(' · ')}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="cursor-pointer rounded-md bg-[#13201b] px-3 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#f2eee5] hover:bg-[#1e322a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13201b]"
            >
              Inspect Details
            </button>
            <a
              href={featured.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold underline underline-offset-2 hover:opacity-75"
            >
              GitHub Repo <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div>
            <h2 className="font-serif text-2xl leading-tight text-[#1b1b19]">
              Selected software builds.
            </h2>
            <p className="mt-0.5 font-mono text-[9px] text-[#1b1b19]/60 uppercase tracking-wider">
              36 public repositories · {PROFILE.githubDisplay}
            </p>
          </div>

          <div className="my-2 flex flex-1 flex-col justify-between gap-2.5 overflow-y-auto passport-scroll pr-1 md:pr-5">
            {others.map((proj, idx) => (
              <div
                key={proj.id}
                className={`${idx > 0 ? 'border-t border-[#1b1b19]/15 pt-2.5' : ''}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="cursor-pointer font-display text-xl font-extrabold text-[#1b1b19] leading-none hover:text-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
                  >
                    {proj.name}
                  </button>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[8.5px] text-[#3d51ec] hover:underline shrink-0"
                  >
                    Repo <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <div className="mt-0.5 font-mono text-[8.5px] text-[#1b1b19]/60">
                  {proj.subtitle} · {proj.stack.join(' / ')}
                </div>
                <p className="mt-1 font-serif text-[11.5px] leading-snug text-[#1b1b19]/85">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex w-fit items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#3d51ec] underline underline-offset-4 hover:text-[#1b1b19]"
          >
            Browse all 36 GitHub repos <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 09 — EDUCATION & CERTIFICATIONS
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread09Credentials() {
  return (
    <SpreadShell
      left={
        <div className="flex h-full flex-col justify-between">
          <div>
            <SpreadKicker num="09" label="CREDENTIALS" />
            <h2 className="mt-2 font-serif text-3xl leading-tight text-[#1b1b19]">
              Education &amp; academic visas.
            </h2>
          </div>

          <div className="my-auto space-y-5 py-3">
            {EDUCATION.map((edu, i) => (
              <div
                key={edu.id}
                className="relative rounded-[10px] border border-[#1b1b19]/18 bg-[#f7f4ec] p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[8.5px] font-bold tracking-[0.16em] text-[#3d51ec] uppercase">
                      {edu.kind} · {edu.year}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-[#1b1b19]">
                      {edu.title}
                    </h3>
                    <p className="mt-0.5 font-serif text-sm text-[#1b1b19]/80">
                      {edu.issuer}
                    </p>
                  </div>
                  <InkStamp
                    top={i === 0 ? '2028' : '2026'}
                    bottom={i === 0 ? 'DEGREE' : 'PYTHON'}
                    variant={i === 0 ? 'cobalt' : 'red'}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="font-serif text-[12.5px] italic text-[#1b1b19]/70">
            Continuous formal CS study paired with uninterrupted production engineering since 2021.
          </p>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div>
            <h2 className="font-serif text-2xl leading-tight text-[#1b1b19]">
              Verified certifications.
            </h2>
            <p className="mt-1 font-mono text-[9px] text-[#1b1b19]/60 uppercase tracking-wider">
              Issued 2021–2026 · Credly transcript linked
            </p>
          </div>

          {/* 2×2 official passport visa stamps */}
          <div className="my-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-1 md:pr-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-[8px] border-2 border-dashed border-[#1b1b19]/25 bg-[#ebe6da]/75 p-3"
              >
                <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-wider text-[#3d51ec]">
                  <span>{cert.code}</span>
                  <span>{cert.year}</span>
                </div>
                <div className="mt-1.5 font-display text-[17px] font-extrabold leading-tight text-[#1b1b19]">
                  {cert.title}
                </div>
                <div className="mt-0.5 font-serif text-[10.5px] text-[#1b1b19]/75">
                  {cert.issuer}
                </div>
                <div className="mt-1.5 flex justify-end">
                  <span
                    className={`font-mono text-[7px] font-bold uppercase tracking-widest ${
                      idx === 3 ? 'text-[#1b1b19]/55' : 'text-[#cb444d]'
                    }`}
                  >
                    ★ CLEARED {cert.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Real DEV.to community & challenge badges strip */}
          <div className="mb-2 md:mr-5 overflow-hidden rounded-[8px] border border-[#1b1b19]/15 bg-white p-1.5 shadow-xs">
            <div className="flex items-center justify-between px-1 pb-1 font-mono text-[7.5px] font-bold tracking-[0.14em] text-[#1b1b19]/65 uppercase">
              <span>DEV.to Badges · Challenges &amp; Streaks</span>
              <span className="text-[#3d51ec]">9 Earned</span>
            </div>
            <div
              className="relative w-full overflow-hidden rounded-[4px] bg-white"
              style={{ aspectRatio: '9.4 / 1' }}
            >
              <img
                src={ASSETS.devBadges}
                alt="Kato Geoffrey's 9 earned DEV.to community and challenge badges including GitHub Copilot CLI Challenge"
                referrerPolicy="no-referrer"
                className="block w-[114%] max-w-none h-auto -ml-[5.5%] -mt-[2.2%]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#1b1b19]/15 pt-3 md:pr-5">
            <a
              href={PROFILE.credly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold text-[#3d51ec] underline underline-offset-4 hover:text-[#1b1b19]"
            >
              {PROFILE.credlyDisplay} <ExternalLink className="h-3 w-3" />
            </a>
            <span className="font-mono text-[8.5px] text-[#1b1b19]/55 uppercase">
              5 Badges + BSc
            </span>
          </div>
        </div>
      }
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   SPREAD Nº 10 — EXIT 2026 / HIRE IN 2027? (mirrors passport-4)
   ─────────────────────────────────────────────────────────────────────────── */
export function Spread10Exit({
  onCopy,
  onOpenPrintCv,
}: {
  onCopy: (text: string, label: string) => void;
  onOpenPrintCv: () => void;
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, val: string, label: string) => {
    onCopy(val, label);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const souvenirStamps = [
    { top: 'PY', label: 'PYTHON', bg: '#7aa7dc' },
    { top: 'LV', label: 'LARAVEL', bg: '#e8c456' },
    { top: 'MM', label: 'PAYMENTS', bg: '#cfd3c6' },
    { top: 'DK', label: 'DEVOPS', bg: '#cab9ea' },
  ];

  return (
    <SpreadShell
      peekBottomTab
      left={
        <div className="flex h-full flex-col justify-between">
          <div>
            <SpreadKicker num="12" label="EXIT 2026" />
            <h2 className="mt-2 font-serif text-3xl leading-[1.08] text-[#1b1b19]">
              Your record,
              <br />
              by the numbers.
            </h2>
          </div>

          <div className="my-auto py-2">
            {/* Three stacked giant hairline-ruled stats matching passport-4 */}
            <div className="flex items-center justify-between border-y border-[#1b1b19]/22 py-3">
              <span className="font-display text-[68px] sm:text-[78px] font-light leading-none text-[#1b1b19] tabular-nums">
                {PROFILE.liveSystemCount}
              </span>
              <span className="rounded-full bg-[#c9505e] px-3.5 py-1 font-serif text-[13px] text-white whitespace-nowrap">
                live systems
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#1b1b19]/22 py-3">
              <span className="font-display text-[68px] sm:text-[78px] font-light leading-none text-[#1b1b19] tabular-nums">
                {PROFILE.repoCount}
              </span>
              <span className="rounded-full bg-[#d4b046] px-3.5 py-1 font-serif text-[13px] text-[#1b1b19] whitespace-nowrap">
                github repos
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#1b1b19]/22 py-3">
              <span className="font-display text-[68px] sm:text-[78px] font-light leading-none text-[#1b1b19] tabular-nums">
                {PROFILE.yearsActive}+
              </span>
              <span className="rounded-full bg-[#6bc6a0] px-3.5 py-1 font-serif text-[13px] text-[#13201b] whitespace-nowrap">
                years shipping
              </span>
            </div>
          </div>

          {/* 4-stamp souvenir strip with postal wavy cancellation lines */}
          <div className="relative flex items-center bg-[#e5e2db] p-2.5 shadow-inner border border-[#1b1b19]/8">
            <div className="grid w-full grid-cols-4 gap-2">
              {souvenirStamps.map((st) => (
                <div
                  key={st.label}
                  className="flex flex-col items-center justify-between py-1.5 border-2 border-dashed border-[#f2eee5]/90"
                  style={{ backgroundColor: st.bg }}
                >
                  <span className="font-display text-lg font-extrabold text-[#1b1b19] leading-none">
                    {st.top}
                  </span>
                  <span className="mt-0.5 font-mono text-[6.5px] font-bold tracking-wider text-[#1b1b19]/80">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
            {/* Wavy postmark SVG overlay */}
            <svg
              viewBox="0 0 120 36"
              className="pointer-events-none absolute -left-2 bottom-2 h-8 w-24 text-[#1b1b19]/55"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M0 8 Q10 3 20 8 T40 8 T60 8" />
              <path d="M0 15 Q10 10 20 15 T40 15 T60 15" />
              <path d="M0 22 Q10 17 20 22 T40 22 T60 22" />
              <circle cx="72" cy="16" r="13" />
              <text x="72" y="18" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none" fontFamily="Space Mono, monospace">
                2026
              </text>
            </svg>
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between">
          <EdgePerforation text="GEOFFKATS" />

          <div>
            <h2 className="font-display text-[56px] sm:text-[66px] font-extrabold leading-[0.88] tracking-tight text-[#cb444d] uppercase">
              Ship
              <br />
              In 2027?
            </h2>
            <div className="mt-4 h-px w-full bg-[#1b1b19]/25 md:pr-5" />
          </div>

          {/* Direct contact & printable CV actions */}
          <div className="my-auto space-y-2.5 py-3 md:pr-6">
            <div className="font-serif text-[13.5px] leading-snug text-[#1b1b19]/85">
              Open for senior full-stack, Python backend, and technical leadership engagements.
            </div>

            <div className="space-y-1.5 pt-1 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email, 'Email copied to clipboard')}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[#1b1b19]/15 py-1.5 text-left hover:text-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
              >
                <span className="truncate">{PROFILE.email}</span>
                {copiedKey === 'email' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#2c6546]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 opacity-55" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone, 'Phone copied to clipboard')}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[#1b1b19]/15 py-1.5 text-left hover:text-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
              >
                <span>{PROFILE.phone}</span>
                {copiedKey === 'phone' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#2c6546]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 opacity-55" />
                )}
              </button>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[9.5px] font-bold text-[#3d51ec]">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:underline">
                  GitHub ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                  LinkedIn ↗
                </a>
                <a href={PROFILE.credly} target="_blank" rel="noreferrer" className="hover:underline">
                  Credly ↗
                </a>
                <span className="text-[#1b1b19]/60 font-normal">Entebbe, Uganda</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenPrintCv}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1b1b19] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f2eee5] transition-colors hover:bg-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
              >
                <Printer className="h-3.5 w-3.5" />
                Open Printable CV / PDF
              </button>
            </div>
          </div>

          {/* Bottom EXIT 2026 black stamp + metallic Gold Seal matching passport-4 */}
          <div className="flex items-center justify-between gap-3 pt-2 md:pr-5">
            <div className="rotate-[-6deg] rounded-[4px] border-2 border-[#1b1b19] px-3 py-1.5 text-center leading-none select-none">
              <div className="font-mono text-[7px] font-bold tracking-[0.18em] text-[#1b1b19]/80 uppercase">
                Synthilogic · Uganda
              </div>
              <div className="font-display text-2xl font-extrabold tracking-tight text-[#1b1b19]">
                EXIT 2026
              </div>
              <div className="font-mono text-[7px] font-bold tracking-[0.22em] text-[#1b1b19]/75 uppercase">
                Cleared
              </div>
            </div>

            <GoldSeal top="ACTIVE" year="2027" />
          </div>
        </div>
      }
    />
  );
}
