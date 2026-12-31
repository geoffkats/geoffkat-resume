import { ASSETS } from '../data/cvData';
import { DeskProps } from './DeskProps';

const COLS = Array.from({ length: 21 }, (_, i) => i + 1);
const ROWS = Array.from({ length: 11 }, (_, i) => i + 1);

export function CuttingMatBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none bg-[#2a6242] no-print"
      aria-hidden="true"
    >
      {/* Generated forest green matte rubber surface with dappled leaf shadows */}
      <img
        src={ASSETS.cuttingMat}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      {/* Rich emerald depth tone matching reference cutting mat */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(56, 128, 84, 0.25) 0%, rgba(20, 56, 36, 0.48) 100%)',
        }}
      />

      {/* Precision SVG cutting mat grid frame */}
      <div className="absolute inset-3 sm:inset-5 md:inset-7 lg:inset-9">
        <svg
          className="h-full w-full opacity-60"
          viewBox="0 0 2200 1200"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="mat-subgrid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path
                d="M 100 0 L 0 0 0 100"
                fill="none"
                stroke="rgba(225, 248, 232, 0.16)"
                strokeWidth="1"
              />
              <path
                d="M 50 44 L 50 56 M 44 50 L 56 50"
                fill="none"
                stroke="rgba(225, 248, 232, 0.22)"
                strokeWidth="0.9"
              />
            </pattern>
            <pattern id="mat-ticks-x" width="100" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M10 16V10 M20 16V10 M30 16V10 M40 16V10 M50 16V6 M60 16V10 M70 16V10 M80 16V10 M90 16V10 M100 16V2"
                stroke="rgba(232, 250, 238, 0.52)"
                strokeWidth="1.2"
                fill="none"
              />
            </pattern>
            <pattern id="mat-ticks-y" width="16" height="100" patternUnits="userSpaceOnUse">
              <path
                d="M16 10H10 M16 20H10 M16 30H10 M16 40H10 M16 50H6 M16 60H10 M16 70H10 M16 80H10 M16 90H10 M16 100H2"
                stroke="rgba(232, 250, 238, 0.52)"
                strokeWidth="1.2"
                fill="none"
              />
            </pattern>
          </defs>

          {/* Outer border */}
          <rect
            x="0"
            y="0"
            width="2200"
            height="1200"
            fill="url(#mat-subgrid)"
            stroke="rgba(232, 250, 238, 0.58)"
            strokeWidth="2"
          />

          {/* Top & bottom ruler tick strips */}
          <rect x="0" y="0" width="2200" height="16" fill="url(#mat-ticks-x)" transform="scale(1,-1) translate(0,-16)" />
          <rect x="0" y="1184" width="2200" height="16" fill="url(#mat-ticks-x)" />

          {/* Left & right ruler tick strips */}
          <rect x="0" y="0" width="16" height="1200" fill="url(#mat-ticks-y)" transform="scale(-1,1) translate(-16,0)" />
          <rect x="2184" y="0" width="16" height="1200" fill="url(#mat-ticks-y)" />

          {/* Subtle diagonal drafting guidelines */}
          <line x1="0" y1="1200" x2="1200" y2="0" stroke="rgba(230,250,235,0.12)" strokeWidth="1" strokeDasharray="8 8" />
          <line x1="1000" y1="1200" x2="2200" y2="0" stroke="rgba(230,250,235,0.12)" strokeWidth="1" strokeDasharray="8 8" />
          <line x1="0" y1="0" x2="1200" y2="1200" stroke="rgba(230,250,235,0.1)" strokeWidth="1" strokeDasharray="8 8" />
          <line x1="1000" y1="0" x2="2200" y2="1200" stroke="rgba(230,250,235,0.1)" strokeWidth="1" strokeDasharray="8 8" />
        </svg>

        {/* Top column coordinate labels */}
        <div className="absolute -top-4.5 inset-x-0 hidden sm:flex justify-around px-4 font-mono text-[10px] text-[#e6f6ec]/75">
          {COLS.map((c) => (
            <span key={`tc-${c}`}>{c}</span>
          ))}
        </div>
        {/* Bottom column coordinate labels */}
        <div className="absolute -bottom-4.5 inset-x-0 hidden sm:flex justify-around px-4 font-mono text-[10px] text-[#e6f6ec]/75">
          {COLS.map((c) => (
            <span key={`bc-${c}`}>{c}</span>
          ))}
        </div>
        {/* Left row coordinate labels */}
        <div className="absolute -left-5 inset-y-0 hidden md:flex flex-col justify-around py-3 font-mono text-[10px] text-[#e6f6ec]/75">
          {ROWS.map((r) => (
            <span key={`lr-${r}`}>{r}</span>
          ))}
        </div>
        {/* Right row coordinate labels */}
        <div className="absolute -right-5 inset-y-0 hidden md:flex flex-col justify-around py-3 font-mono text-[10px] text-[#e6f6ec]/75">
          {ROWS.map((r) => (
            <span key={`rr-${r}`}>{r}</span>
          ))}
        </div>
      </div>

      {/* Subtle tactile corner desk props (hidden below lg to avoid crowding) */}
      <DeskProps />

      {/* Subtle corner leaf shadow vignette for organic daylight feel */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(10,26,18,0.65) 0%, transparent 38%), radial-gradient(circle at 88% 85%, rgba(10,26,18,0.55) 0%, transparent 40%)',
        }}
      />
    </div>
  );
}
