/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Mail } from 'lucide-react';
import { ContactModal } from './components/ContactModal';
import { CuttingMatBackdrop } from './components/CuttingMatBackdrop';
import { DetailDrawer, type SelectedItem } from './components/DetailDrawer';
import { PassportCursor } from './components/PassportCursor';
import { BackCover, FrontCover } from './components/PassportCovers';
import { PrintCvModal } from './components/PrintCvModal';
import {
  Spread01Identity,
  Spread02Systems,
  Spread03WithTrack,
  Spread04Stack,
  Spread05ExperienceOne,
} from './components/spreads/SpreadsA';
import {
  Spread06ExperienceTwo,
  Spread07Production,
  Spread08Projects,
  Spread09Credentials,
  Spread10Exit,
} from './components/spreads/SpreadsB';
import { Spread2026Archive } from './components/spreads/Spread2026Archive';
import { Spread2027Goals } from './components/spreads/Spread2027Goals';
import { CHAPTERS, PROFILE } from './data/cvData';

const TOTAL_PAGES = CHAPTERS.length; // 0..11

export default function App() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<'next' | 'prev'>('next');
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [printOpen, setPrintOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const goTo = useCallback((target: number) => {
    setPage((current) => {
      const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, target));
      if (clamped !== current) {
        setDir(clamped > current ? 'next' : 'prev');
      }
      return clamped;
    });
  }, []);

  const next = useCallback(() => goTo(page + 1), [goTo, page]);
  const prev = useCallback(() => goTo(page - 1), [goTo, page]);

  const handleCopy = useCallback((text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setToast(label);
    window.setTimeout(() => {
      setToast((prevToast) => (prevToast === label ? null : prevToast));
    }, 2000);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        setPrintOpen(false);
        setContactOpen(false);
        return;
      }
      if (selectedItem || printOpen || contactOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(page + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(page - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(TOTAL_PAGES - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, goTo, page, printOpen, selectedItem]);

  const currentChapter = CHAPTERS[page];

  const renderPage = () => {
    switch (page) {
      case 0:
        return <FrontCover onOpen={() => goTo(1)} />;
      case 1:
        return (
          <Spread01Identity
            onSelectStamp={(data) => setSelectedItem({ kind: 'stamp', data })}
            onCopy={handleCopy}
          />
        );
      case 2:
        return <Spread02Systems onJumpTo={goTo} />;
      case 3:
        return <Spread03WithTrack />;
      case 4:
        return <Spread04Stack />;
      case 5:
        return <Spread05ExperienceOne />;
      case 6:
        return <Spread06ExperienceTwo />;
      case 7:
        return (
          <Spread07Production
            onSelectSystem={(data) => setSelectedItem({ kind: 'system', data })}
          />
        );
      case 8:
        return (
          <Spread08Projects
            onSelectProject={(data) => setSelectedItem({ kind: 'project', data })}
          />
        );
      case 9:
        return <Spread09Credentials />;
      case 10:
        return <Spread2026Archive />;
      case 11:
        return <Spread2027Goals />;
      case 12:
        return (
          <Spread10Exit
            onCopy={handleCopy}
            onOpenPrintCv={() => setPrintOpen(true)}
          />
        );
      case 13:
      default:
        return <BackCover onRestart={() => goTo(0)} />;
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between">
      {/* Green cutting mat desk with ruler ticks and dappled canopy shadows */}
      <CuttingMatBackdrop />

      {/* Center passport stage with full vertical breathing room */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 sm:px-8 pt-6 pb-20 lg:py-5 no-print">
        {/* Active passport cover or spread */}
        <div
          key={page}
          className={`w-full flex items-center justify-center ${
            dir === 'next' ? 'animate-spread-next' : 'animate-spread-prev'
          }`}
        >
          {renderPage()}
        </div>
      </main>

      {/* Desktop Left Green Board: Vertical Ruler Chapter Rail + Prev Arrow */}
      <aside
        aria-label="Passport chapter index"
        className="hidden lg:flex fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-30 items-center gap-3 no-print"
      >
        <div className="flex flex-col items-center gap-1 py-2">
          {CHAPTERS.map((ch) => {
            const active = page === ch.id;
            const short = ch.id === 0 ? 'F' : ch.id === TOTAL_PAGES - 1 ? 'B' : String(ch.id).padStart(2, '0');
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goTo(ch.id)}
                title={`${ch.badge} · ${ch.label}`}
                aria-label={`Go to ${ch.label}`}
                data-cursor={short}
                className={`group flex h-5 cursor-pointer items-center gap-1.5 rounded px-1.5 font-mono text-[9px] font-bold tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] ${
                  active
                    ? 'bg-[#f2ce4e] text-[#14261c] shadow-sm scale-105'
                    : 'text-[#e6f6ec]/65 hover:bg-white/10 hover:text-[#f2eee5]'
                }`}
              >
                <span
                  className={`h-px transition-all ${
                    active ? 'w-2 bg-[#14261c]' : 'w-1.5 bg-[#e6f6ec]/40 group-hover:w-2 group-hover:bg-[#f2ce4e]'
                  }`}
                />
                <span>{short}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={prev}
          disabled={page === 0}
          aria-label="Previous spread"
          className={`flex h-10 w-10 items-center justify-center rounded-full bg-[#173624]/80 text-[#f2eee5] border border-[#e6f6ec]/25 backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] ${
            page === 0
              ? 'opacity-25 cursor-not-allowed'
              : 'cursor-pointer hover:bg-[#173624] hover:border-[#f2ce4e]/70 hover:scale-105'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </aside>

      {/* Desktop Right Green Board: Next Arrow */}
      <button
        type="button"
        onClick={next}
        disabled={page === TOTAL_PAGES - 1}
        aria-label="Next spread"
        className={`hidden lg:flex fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-[#173624]/80 text-[#f2eee5] border border-[#e6f6ec]/25 backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] no-print ${
          page === TOTAL_PAGES - 1
            ? 'opacity-25 cursor-not-allowed'
            : 'cursor-pointer hover:bg-[#173624] hover:border-[#f2ce4e]/70 hover:scale-105'
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Desktop Bottom-Left Green Board: Clipped Interactive Contact Calling Card */}
      <button
        type="button"
        onClick={() => setContactOpen(true)}
        data-cursor="CHAT"
        aria-label="Open contact card for Kato Geoffrey"
        className="group hidden lg:flex fixed left-4 xl:left-6 bottom-9 z-30 w-[148px] xl:w-[162px] rotate-[-3deg] cursor-pointer flex-col items-start rounded-[5px] bg-[#efeadd] paper-grain px-3.5 py-2.5 text-left border border-[#1b1b19]/15 shadow-[6px_12px_24px_rgba(6,18,11,0.48)] transition-transform duration-150 hover:-translate-y-1 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] no-print"
      >
        {/* Brass paperclip gripping top edge */}
        <svg
          viewBox="0 0 28 52"
          className="absolute -top-5 right-3 h-10 w-5 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 12 V38 C9 44 19 44 19 38 V10 C19 4 11 4 11 10 V32 C11 35 15 35 15 32 V14"
            stroke="#d7b254"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
        <div className="mt-1 flex w-full items-center justify-between">
          <span className="font-mono text-[7.5px] font-bold tracking-[0.14em] text-[#256b49] uppercase">
            EBB · Direct
          </span>
          <Mail className="h-3.5 w-3.5 text-[#1b1b19] group-hover:text-[#3d51ec]" />
        </div>
        <div className="mt-0.5 font-display text-xl font-extrabold leading-none text-[#1b1b19] uppercase tracking-tight group-hover:text-[#3d51ec]">
          Contact Me
        </div>
        <div className="mt-1 font-serif text-[10.5px] leading-tight text-[#1b1b19]/75">
          Email, WhatsApp &amp; Call
        </div>
      </button>

      {/* Desktop Bottom-Right Green Board: Pinned Tactile "Download CV" Desk Card */}
      <button
        type="button"
        onClick={() => setPrintOpen(true)}
        data-cursor="PDF"
        aria-label="Open full CV to view or download PDF"
        className="group hidden lg:flex fixed right-4 xl:right-6 bottom-9 z-30 w-[148px] xl:w-[162px] rotate-[3deg] cursor-pointer flex-col items-start rounded-[5px] bg-[#f2eee5] paper-grain px-3.5 py-2.5 text-left border border-[#1b1b19]/15 shadow-[6px_12px_24px_rgba(6,18,11,0.48)] transition-transform duration-150 hover:-translate-y-1 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] no-print"
      >
        {/* Brass pin / staple visual at top center */}
        <span
          className="absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border border-[#6e4f0e]/60 shadow-sm"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #f5df86 0%, #c99e36 60%, #7e5d14 100%)',
          }}
          aria-hidden="true"
        />
        <div className="mt-1 flex w-full items-center justify-between">
          <span className="font-mono text-[7.5px] font-bold tracking-[0.14em] text-[#cb444d] uppercase">
            Resume · PDF
          </span>
          <FileText className="h-3.5 w-3.5 text-[#1b1b19] group-hover:text-[#3d51ec]" />
        </div>
        <div className="mt-0.5 font-display text-xl font-extrabold leading-none text-[#1b1b19] uppercase tracking-tight group-hover:text-[#3d51ec]">
          Download CV
        </div>
        <div className="mt-1 font-serif text-[10.5px] leading-tight text-[#1b1b19]/75">
          View ATS sheet &amp; save PDF
        </div>
      </button>

      {/* Quiet corner desk marks on desktop */}
      <button
        type="button"
        onClick={() => goTo(0)}
        title="Back to Front Cover"
        className="hidden lg:flex fixed bottom-3 left-5 z-20 items-center gap-2 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e] no-print"
      >
        <span className="font-display text-2xl font-extrabold tracking-tighter leading-none bg-gradient-to-r from-[#54b8f0] via-[#71cfa8] to-[#ee6f6e] bg-clip-text text-transparent drop-shadow">
          KG
        </span>
      </button>

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        className="hidden lg:inline fixed bottom-3 right-5 z-20 font-mono text-[10.5px] font-bold tracking-wide text-[#e6f6ec]/85 hover:text-white whitespace-nowrap no-print"
      >
        {PROFILE.githubDisplay}
      </a>

      {/* Compact mobile/tablet bottom navigation bar (hidden on desktop so passport gets full height) */}
      <footer className="lg:hidden fixed bottom-0 inset-x-0 z-30 flex items-center justify-center px-3 py-2.5 pointer-events-none no-print">
        <nav
          aria-label="Passport chapters"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#e6f6ec]/25 bg-[#123020]/86 px-2 py-1.5 text-[#f2eee5] backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.32)]"
        >
          <button
            type="button"
            onClick={prev}
            disabled={page === 0}
            aria-label="Previous page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/12 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1.5">
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#f2ce4e] whitespace-nowrap">
              {currentChapter.badge}
            </span>
            <span className="hidden sm:inline font-serif text-xs text-[#f2eee5]/90 whitespace-nowrap">
              {currentChapter.label}
            </span>
          </div>

          <button
            type="button"
            onClick={next}
            disabled={page === TOTAL_PAGES - 1}
            aria-label="Next page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/12 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="mx-0.5 h-4 w-px bg-white/20" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            aria-label="Contact Kato Geoffrey"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/12 text-[#f2eee5] hover:bg-[#f2ce4e] hover:text-[#14261c]"
          >
            <Mail className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setPrintOpen(true)}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#f2eee5] px-3 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#17281f] hover:bg-[#f2ce4e] whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5" />
            CV PDF
          </button>
        </nav>
      </footer>

      {/* Subtle clipboard toast */}
      {toast && (
        <div
          role="status"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1b1b19] px-4 py-2 font-mono text-[10px] font-bold tracking-wider text-[#f2eee5] shadow-lg no-print"
        >
          {toast}
        </div>
      )}

      {/* Interactive stamp / project / live-system inspector */}
      <DetailDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* Full ATS printable CV modal */}
      <PrintCvModal open={printOpen} onClose={() => setPrintOpen(false)} />

      {/* Direct postcard-style contact modal */}
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onCopy={handleCopy}
      />

      {/* Contextual rubber-stamp desktop cursor */}
      <PassportCursor />
    </div>
  );
}
