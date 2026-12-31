import { ASSETS, PROFILE } from '../data/cvData';
import { CoverDotMatrixEmblem } from './PassportEmblems';

export function FrontCover({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Peeking vintage postcard behind top edge */}
      <div
        className="pointer-events-none absolute -top-6 sm:-top-7 left-[22%] w-24 sm:w-28 rotate-[-4deg] overflow-hidden rounded-t-[5px] border-[3px] border-[#f2eee5] bg-[#6e4652] shadow-md select-none"
        aria-hidden="true"
      >
        <div className="relative h-12 w-full">
          <img
            src={ASSETS.postcardEntebbe}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#2b1f27]/45" />
          <span className="absolute top-1 left-2 font-serif text-[8.5px] font-semibold italic text-[#f8efe3]">
            Greetings from
          </span>
        </div>
      </div>

      {/* Peeking builder sticker behind right middle edge */}
      <div
        className="pointer-events-none hidden sm:flex absolute right-[-22px] top-[34%] h-24 w-16 rotate-[5deg] items-center justify-center overflow-hidden rounded-r-xl border-[3px] border-[#f2eee5] bg-[#e9e3d5] shadow-md select-none"
        aria-hidden="true"
      >
        <img
          src={ASSETS.stickerBadge}
          alt=""
          referrerPolicy="no-referrer"
          className="h-20 w-20 object-cover translate-x-2"
        />
      </div>

      {/* Peeking red HELLO badge behind bottom-right edge */}
      <div
        className="pointer-events-none absolute -right-4 sm:-right-7 bottom-8 h-16 w-12 rotate-[7deg] rounded-r-[7px] border-[3px] border-[#f4f1ea] bg-[#e2575b] shadow-md select-none"
        aria-hidden="true"
      >
        <div className="mt-5 ml-1 h-7 rounded-sm bg-[#f8f6f2]" />
      </div>

      {/* Main closed passport book cover */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Kato Geoffrey's Engineer Passport CV"
        className="group relative flex aspect-[3/4] h-[min(76vh,540px)] sm:h-[min(82vh,640px)] lg:h-[min(84vh,680px)] max-w-[88vw] cursor-pointer flex-col justify-between overflow-hidden rounded-l-[10px] rounded-r-[22px] bg-[#2a3b75] p-6 sm:p-8 text-left shadow-[0_24px_60px_rgba(7,18,12,0.58),0_2px_0_rgba(255,255,255,0.12)_inset] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f2ce4e]"
      >
        {/* Pebbled royal-navy leather texture */}
        <img
          src={ASSETS.leatherCover}
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-normal"
        />
        {/* Subtle indigo warmth tint matching reference leather cover */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(155deg, rgba(66, 86, 165, 0.56) 0%, rgba(34, 48, 102, 0.45) 55%, rgba(22, 30, 72, 0.68) 100%)',
          }}
        />
        {/* Ribbed book spine groove along left edge */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-6"
          style={{
            background:
              'linear-gradient(to right, rgba(15,22,52,0.6) 0%, rgba(92,115,194,0.22) 38%, rgba(12,18,45,0.5) 75%, transparent 100%)',
          }}
        />
        {/* Perimeter stitched leather border */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-l-[5px] rounded-r-[16px] border border-dashed border-[#a6b8e6]/30"
          aria-hidden="true"
        />

        {/* Top foil row */}
        <div className="relative z-10 flex items-start justify-between pl-2">
          <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.16em] text-[#dce5f7]/90 uppercase">
            KATO GEOFFREY
          </span>
          <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-[#dce5f7]/80">
            2021–2026
          </span>
        </div>

        {/* Foil title */}
        <div className="relative z-10 mt-1 text-center pl-2">
          <h1 className="foil-text font-display text-[38px] sm:text-[46px] font-extrabold leading-[0.88] tracking-[0.03em] uppercase">
            Engineer
            <br />
            Passport
          </h1>
        </div>

        {/* Embossed dot-matrix double-pill emblem */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center pl-2 transition-transform duration-200 group-hover:scale-[1.03]">
          <CoverDotMatrixEmblem />
        </div>

        {/* Bottom foil holder identity */}
        <div className="relative z-10 text-center pl-2">
          <div className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-[#e1e9f8]/90 uppercase">
            {PROFILE.displayName} ({PROFILE.handle})
          </div>
          <div className="mt-1.5 font-mono text-[8px] tracking-[0.2em] text-[#f2ce4e]/90 uppercase opacity-90 group-hover:opacity-100">
            Click to open passport →
          </div>
        </div>
      </button>
    </div>
  );
}

export function BackCover({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Peeking back of top card */}
      <div
        className="pointer-events-none absolute -top-6 right-[20%] h-10 w-24 rotate-[4deg] rounded-t-[5px] bg-[#eae6dd] shadow-md"
        aria-hidden="true"
      />
      {/* Peeking sticker silhouette left side */}
      <div
        className="pointer-events-none hidden sm:block absolute -left-3.5 top-[38%] h-20 w-8 rotate-[-4deg] rounded-l-full bg-[#e6e2da] shadow-md"
        aria-hidden="true"
      />
      {/* Peeking card bottom-left */}
      <div
        className="pointer-events-none absolute -left-7 bottom-7 h-16 w-12 rotate-[-8deg] rounded-l-[7px] bg-[#9b9ea0] shadow-md"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onRestart}
        aria-label="Return to front cover of passport"
        className="group relative flex aspect-[3/4] h-[min(76vh,540px)] sm:h-[min(82vh,640px)] lg:h-[min(84vh,680px)] max-w-[88vw] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-l-[22px] rounded-r-[10px] bg-[#2a3b75] p-6 sm:p-8 shadow-[0_24px_60px_rgba(7,18,12,0.58)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f2ce4e]"
      >
        <img
          src={ASSETS.leatherCover}
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(205deg, rgba(66, 86, 165, 0.52) 0%, rgba(34, 48, 102, 0.5) 55%, rgba(22, 30, 72, 0.72) 100%)',
          }}
        />
        {/* Ribbed book spine on right edge for back cover */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6"
          style={{
            background:
              'linear-gradient(to left, rgba(15,22,52,0.6) 0%, rgba(92,115,194,0.22) 38%, rgba(12,18,45,0.5) 75%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-l-[16px] rounded-r-[5px] border border-dashed border-[#a6b8e6]/30"
          aria-hidden="true"
        />

        <div className="h-4" />
        <div className="relative z-10 pr-2 transition-transform duration-200 group-hover:scale-105">
          <CoverDotMatrixEmblem debossed />
        </div>
        <div className="relative z-10 pr-2 text-center">
          <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#dce5f7]/80 uppercase">
            KATO GEOFFREY · ENGINEER PASSPORT
          </div>
          <div className="mt-1.5 font-mono text-[8px] tracking-[0.16em] text-[#f2ce4e]/85 uppercase">
            ← Return to front cover
          </div>
        </div>
      </button>
    </div>
  );
}
