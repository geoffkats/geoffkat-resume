export function DeskProps() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none hidden lg:block"
      aria-hidden="true"
    >
      {/* Top-Left: Matte black architectural technical pen with brushed brass clip */}
      <div
        className="absolute top-[7%] left-[3.5%] xl:left-[4.5%] rotate-[19deg]"
        style={{ filter: 'drop-shadow(8px 14px 14px rgba(6, 18, 11, 0.48))' }}
      >
        <svg viewBox="0 0 280 34" className="w-[180px] xl:w-[225px] h-auto" fill="none">
          <defs>
            <linearGradient id="pen-barrel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c3f44" />
              <stop offset="32%" stopColor="#1e2024" />
              <stop offset="78%" stopColor="#111214" />
              <stop offset="100%" stopColor="#26292e" />
            </linearGradient>
            <linearGradient id="pen-brass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f3dc84" />
              <stop offset="48%" stopColor="#c49a38" />
              <stop offset="100%" stopColor="#7a5a18" />
            </linearGradient>
          </defs>

          {/* Back end cap */}
          <rect x="6" y="10" width="10" height="14" rx="2" fill="url(#pen-brass)" />
          {/* Main matte body */}
          <rect x="16" y="8" width="176" height="18" rx="2" fill="url(#pen-barrel)" />
          {/* Subtle knurled grip section */}
          <rect x="192" y="8.5" width="38" height="17" fill="#17191c" />
          {[196, 200, 204, 208, 212, 216, 220, 224].map((x) => (
            <line
              key={x}
              x1={x}
              y1="9"
              x2={x}
              y2="25"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
          ))}
          {/* Brass collar ring */}
          <rect x="188" y="8" width="4" height="18" fill="url(#pen-brass)" />
          <rect x="230" y="8.5" width="5" height="17" fill="url(#pen-brass)" />
          {/* Tapered nib cone */}
          <path d="M235 9 L264 15.2 L264 18.8 L235 25 Z" fill="#1a1c20" />
          {/* Fine brass technical tip */}
          <path d="M264 15.5 L274 16.5 L274 17.5 L264 18.5 Z" fill="url(#pen-brass)" />
          {/* Brass pocket clip */}
          <rect x="28" y="4" width="68" height="4.5" rx="2" fill="url(#pen-brass)" />
          <circle cx="33" cy="6.2" r="2.2" fill="#e6c85f" />
          {/* Subtle top specular reflection line */}
          <line x1="20" y1="12" x2="184" y2="12" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        </svg>
      </div>

      {/* Top-Right: Loose vintage airmail postage stamp & antique brass seal coin */}
      <div className="absolute top-[7.5%] right-[4%] xl:right-[5%] flex items-start gap-4">
        {/* Loose perforated stamp */}
        <div
          className="rotate-[11deg] bg-[#f1ede2] p-1.5 shadow-[6px_12px_18px_rgba(6,18,11,0.42)] border-[2.5px] border-dashed border-[#d9d3c3]"
        >
          <div className="flex h-[70px] w-[58px] flex-col justify-between bg-[#e6dfd0] p-1.5 border border-[#cb444d]/35">
            <div className="flex items-center justify-between font-mono text-[6.5px] font-bold text-[#cb444d] leading-none">
              <span>UG</span>
              <span>2026</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#27386b]/55 font-display text-sm font-extrabold text-[#27386b] leading-none">
                K
              </div>
              <span className="mt-0.5 font-mono text-[5.5px] tracking-[0.14em] text-[#27386b]/80 uppercase">
                Entebbe
              </span>
            </div>
            <div className="text-center font-mono text-[5.5px] font-bold tracking-[0.18em] text-[#cb444d] uppercase leading-none">
              Par Avion
            </div>
          </div>
        </div>

        {/* Small antique brass coin / desk token */}
        <div
          className="mt-9 flex h-9 w-9 rotate-[-18deg] items-center justify-center rounded-full shadow-[4px_8px_12px_rgba(6,18,11,0.45)]"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #f5df86 0%, #c99e36 58%, #7e5d14 100%)',
          }}
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#6e4f0e]/50 font-mono text-[7px] font-bold text-[#523805]">
            26
          </div>
        </div>
      </div>
    </div>
  );
}
