import { Code2, Cpu, Database, Layers, Server } from 'lucide-react';
import { ASSETS, type SkillTimelineItem } from '../data/cvData';

/** Helper: Euclidean distance from point (px, py) to segment (x1, y1)-(x2, y2) */
function distToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(px - projX, py - projY);
}

/** Signature embossed halftone dot-matrix letter "K" cover mark */
export function CoverDotMatrixEmblem({ debossed = false }: { debossed?: boolean }) {
  const dots: { cx: number; cy: number }[] = [];
  const spacing = 8.4;
  const cols = 20;
  const rows = 20;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * spacing + 6;
      const y = r * spacing + 6;

      // Bold vertical stem of "K"
      const inStem =
        c >= 2 &&
        c <= 6 &&
        r >= 1 &&
        r <= 18 &&
        !(c === 2 && (r === 1 || r === 18));

      // Upper diagonal arm sweeping up-right from waist
      const inUpperArm =
        c >= 7 &&
        r >= 1 &&
        r <= 10 &&
        distToSegment(c, r, 6.2, 9.8, 16.0, 2.0) <= 2.15;

      // Lower diagonal leg sweeping down-right from waist
      const inLowerLeg =
        c >= 7 &&
        r >= 9 &&
        r <= 18 &&
        distToSegment(c, r, 6.8, 9.4, 16.2, 17.2) <= 2.15;

      if (inStem || inUpperArm || inLowerLeg) {
        dots.push({ cx: x, cy: y });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 172 172"
      className={debossed ? 'h-24 w-24 sm:h-28 sm:w-28 opacity-55' : 'h-36 w-36 sm:h-44 sm:w-44 md:h-48 md:w-48'}
      aria-label="K monogram emblem"
    >
      <defs>
        <linearGradient id="foil-dot-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d3dcfa" />
          <stop offset="48%" stopColor="#a4c9ec" />
          <stop offset="100%" stopColor="#c7d5e8" />
        </linearGradient>
      </defs>
      {debossed ? (
        <path
          d="M28 16 H56 Q62 16 62 22 V72 L116 20 Q121 15 128 15 H146 Q154 15 148 23 L89 82 L150 149 Q156 156 147 156 H128 Q121 156 116 151 L62 94 V150 Q62 156 56 156 H28 Q22 156 22 150 V22 Q22 16 28 16 Z"
          fill="#121d42"
        />
      ) : (
        dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.cx}
            cy={d.cy}
            r="3.2"
            fill="url(#foil-dot-grad)"
            className="drop-shadow-[0_1px_0_rgba(12,18,45,0.85)]"
          />
        ))
      )}
    </svg>
  );
}

/** Center sewn binding thread stitches connecting left & right passport pages */
export function SpineStitches() {
  const positions = [14, 32, 50, 68, 86];
  return (
    <div
      className="pointer-events-none absolute inset-y-0 left-1/2 z-30 -translate-x-1/2 flex flex-col justify-between py-2"
      aria-hidden="true"
    >
      <div className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-sm" />
      {positions.map((pos) => (
        <div
          key={pos}
          className="h-7 w-[3px] rounded-full bg-gradient-to-b from-[#d8d5cd] via-[#f7f5f0] to-[#c7c2b7] shadow-[0_0_2px_rgba(0,0,0,0.28)]"
        />
      ))}
      <div className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-sm" />
    </div>
  );
}

/** Vertical dot-matrix perforated passport identifier running down outer right margin */
export function EdgePerforation({ text = 'GEOFFKATS', dark = false }: { text?: string; dark?: boolean }) {
  return (
    <div
      className={`pointer-events-none hidden sm:flex absolute right-2.5 top-12 flex-col items-center gap-[3px] font-mono text-[10px] leading-none tracking-widest select-none ${
        dark ? 'text-white/30' : 'text-[#1b1b19]/28'
      }`}
      aria-hidden="true"
    >
      {text.split('').map((ch, i) => (
        <span key={i} className="font-bold">
          {ch}
        </span>
      ))}
    </div>
  );
}

/** Standard black editorial spread badge matching reference ("Nº 01" etc.) */
export function SpreadKicker({
  num,
  label,
  light = false,
}: {
  num: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
          light ? 'bg-[#f2eee5] text-[#2638b8]' : 'bg-[#1b1b19] text-[#f2eee5]'
        }`}
      >
        Nº {num}
      </span>
      <span
        className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
          light ? 'text-[#f2eee5]/90' : 'text-[#1b1b19]/80'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/** Circular vintage rubber ink stamp */
export function InkStamp({
  top,
  bottom,
  variant = 'cobalt',
  size = 'md',
  active = false,
  muted = false,
  onClick,
  title,
}: {
  top: string;
  bottom: string;
  variant?: 'cobalt' | 'filled' | 'red' | 'charcoal';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  muted?: boolean;
  onClick?: () => void;
  title?: string;
}) {
  const sizeClass =
    size === 'sm' ? 'h-12 w-12 text-[8px]' : size === 'lg' ? 'h-[68px] w-[68px] text-[10px]' : 'h-[58px] w-[58px] text-[9px]';

  const styleClass = muted
    ? 'border-dashed border-[#1b1b19]/25 text-[#1b1b19]/35 bg-transparent'
    : variant === 'filled'
      ? 'bg-[#4659f0] border-[#4659f0] text-white shadow-sm'
      : variant === 'red'
        ? 'border-[#cb444d] text-[#cb444d] bg-[#cb444d]/5'
        : variant === 'charcoal'
          ? 'border-[#1b1b19]/75 text-[#1b1b19]/85 bg-[#1b1b19]/[0.03]'
          : 'border-[#4659f0]/80 text-[#3c50e6] bg-[#4659f0]/[0.07]';

  const content = (
    <span
      className={`relative flex flex-col items-center justify-center rounded-full border-2 text-center leading-none transition-transform duration-150 ${sizeClass} ${styleClass} ${
        onClick ? 'cursor-pointer hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]' : ''
      }`}
    >
      <span
        className={`pointer-events-none absolute inset-[2px] rounded-full border ${
          muted ? 'border-transparent' : variant === 'filled' ? 'border-white/55' : 'border-current opacity-55'
        }`}
      />
      <span className="font-display text-[13px] font-extrabold tracking-tight leading-none">
        {top}
      </span>
      <span className="mt-0.5 font-mono text-[6.5px] font-bold tracking-wider uppercase opacity-90">
        {bottom}
      </span>
      {active && (
        <span
          className="pointer-events-none -inset-1.5 absolute rounded-full border-2 border-[#ee6f6e] rotate-[-8deg]"
          style={{ borderRadius: '54% 46% 51% 49% / 48% 54% 46% 52%' }}
        />
      )}
    </span>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} title={title} className="focus-visible:outline-none">
        {content}
      </button>
    );
  }
  return <div title={title}>{content}</div>;
}

/** Diamond "HIGH OUTPUT / FULL-STACK" ink stamp matching screenshot 8 */
export function PowerUserStamp() {
  return (
    <div
      className="relative flex h-20 w-20 rotate-[-12deg] items-center justify-center select-none"
      aria-hidden="true"
    >
      <div className="h-14 w-14 rotate-45 border-[2.5px] border-[#254440] bg-[#e9e3d5]/90 p-0.5 shadow-sm">
        <div className="flex h-full w-full items-center justify-center border border-[#d64e4b]/80" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span className="font-mono text-[6.5px] font-bold tracking-wider text-[#254440]">
          FULL-STACK
        </span>
        <span className="my-0.5 bg-[#254440] px-2 py-0.5 font-display text-[11px] font-extrabold tracking-wide text-[#f2eee5]">
          HIGH OUTPUT
        </span>
        <span className="font-mono text-[6.5px] font-bold tracking-wider text-[#d64e4b]">
          2021–2026
        </span>
      </div>
    </div>
  );
}

/** Metallic gold embossed renewal seal matching screenshot 4 */
export function GoldSeal({ top = 'ACTIVE', year = '2027' }: { top?: string; year?: string }) {
  return (
    <div
      className="gold-seal relative flex h-24 w-24 items-center justify-center rounded-full p-2 select-none"
      aria-label={`${top} ${year}`}
    >
      <div className="gold-seal-inner flex h-full w-full flex-col items-center justify-center rounded-full border border-[#8f6814]/60 text-[#4f3605]">
        <span className="font-mono text-[7px] font-bold tracking-[0.2em] uppercase opacity-90">
          {top}
        </span>
        <span className="font-display text-2xl font-extrabold leading-none tracking-tight">
          {year}
        </span>
        <span className="mt-0.5 font-mono text-[5.5px] tracking-[0.18em] opacity-75">
          ★ ★ ★
        </span>
      </div>
    </div>
  );
}

/** Tilted vintage red "HELLO my name is KATO" sticker matching screenshot 7 */
export function HelloNameSticker({ name = 'KATO', subtitle = 'ENGINEER · 2021–2026' }: { name?: string; subtitle?: string }) {
  return (
    <div
      className="w-40 sm:w-44 rotate-[-9deg] overflow-hidden rounded-[8px] border-[3px] border-[#f4f1ea] bg-[#e2575b] shadow-[0_6px_16px_rgba(0,0,0,0.2)] select-none"
      aria-hidden="true"
    >
      <div className="px-3 pt-1.5 pb-1 text-center text-white leading-none">
        <div className="font-display text-lg font-extrabold tracking-wide">HELLO</div>
        <div className="font-serif text-[8px] italic opacity-95">my name is</div>
      </div>
      <div className="mx-1.5 mb-1.5 flex h-11 items-center justify-center rounded-[3px] bg-[#f8f6f2]">
        <span className="rotate-[-3deg] font-display text-3xl font-extrabold italic tracking-tight text-[#141413]">
          {name}
        </span>
      </div>
      <div className="pb-1 text-center font-mono text-[5.5px] tracking-[0.18em] text-white/90 uppercase">
        {subtitle}
      </div>
    </div>
  );
}

/** Vintage tilted "Greetings from Entebbe" postcard using generated Lake Victoria art */
export function EntebbePostcard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-28 sm:w-32 rotate-[-5deg] overflow-hidden rounded-[4px] border-[3px] border-[#f2eee5] bg-[#31242b] shadow-[0_6px_16px_rgba(0,0,0,0.26)] select-none ${className}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={ASSETS.postcardEntebbe}
          alt="Vintage postcard of Lake Victoria shoreline in Entebbe, Uganda"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b1f27]/65 via-transparent to-[#1d141a]/80" />
        <div className="absolute top-1.5 left-2 font-serif text-[9px] font-semibold italic text-[#f8efe3] drop-shadow">
          Greetings from
        </div>
        <div className="absolute bottom-1.5 inset-x-1 text-center leading-none">
          <div className="font-display text-sm font-extrabold tracking-wide text-[#f7c86a] drop-shadow">
            ENTEBBE
          </div>
          <div className="font-mono text-[6px] tracking-[0.18em] text-[#f8efe3]/90 uppercase">
            Lake Victoria · Uganda
          </div>
        </div>
      </div>
    </div>
  );
}

/** Perforated postage stamp for the Core Stack timeline spread */
export function PostageStamp({ item }: { item: SkillTimelineItem }) {
  const Icon =
    item.glyph === 'php'
      ? Server
      : item.glyph === 'db'
        ? Database
        : item.glyph === 'react'
          ? Layers
          : item.glyph === 'python'
            ? Cpu
            : Code2;

  return (
    <div
      className="stamp-perforated relative flex h-[74px] w-[78px] shrink-0 flex-col justify-between p-1.5 border-[3px] border-dashed border-[#f2eee5]/90"
      style={{ backgroundColor: item.bg }}
    >
      <div className="flex items-center justify-between font-mono text-[7px] font-bold text-[#1b1b19]/75 leading-none">
        <span>{item.year}</span>
        <span>✦</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1b1b19]/10 text-[#1b1b19]">
          <Icon className="h-4 w-4" strokeWidth={2.2} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-1 leading-none">
        <span className="truncate font-display text-[9px] font-extrabold tracking-tight text-[#1b1b19]">
          {item.label}
        </span>
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: item.dotColor }}
        />
      </div>
    </div>
  );
}
