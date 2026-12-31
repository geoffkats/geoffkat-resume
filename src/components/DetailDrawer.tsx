import { ExternalLink, X } from 'lucide-react';
import type { MilestoneStamp, ProductionSystem, ProjectItem } from '../data/cvData';

export type SelectedItem =
  | { kind: 'stamp'; data: MilestoneStamp }
  | { kind: 'system'; data: ProductionSystem }
  | { kind: 'project'; data: ProjectItem };

export function DetailDrawer({
  item,
  onClose,
}: {
  item: SelectedItem | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px] no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-[16px] border-2 border-[#27386b] bg-[#f2eee5] paper-grain p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#1b1b19]/8 text-[#1b1b19] hover:bg-[#1b1b19]/16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
        >
          <X className="h-4 w-4" />
        </button>

        {item.kind === 'stamp' && (
          <div>
            <div className="font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#3d51ec] uppercase">
              Visa Stamp · {item.data.year}
            </div>
            <h3 className="mt-1.5 font-display text-3xl font-extrabold text-[#1b1b19] leading-none">
              {item.data.top} · {item.data.bottom}
            </h3>
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-[#1b1b19]/88">
              {item.data.detail}
            </p>
          </div>
        )}

        {item.kind === 'system' && (
          <div>
            <div className="font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#3d51ec] uppercase">
              Live Production System · {item.data.category} · {item.data.year}
            </div>
            <h3 className="mt-1.5 font-display text-3xl font-extrabold text-[#1b1b19] leading-tight pr-8">
              {item.data.name}
            </h3>
            <div className="mt-1 font-mono text-[11px] text-[#1b1b19]/65">
              {item.data.displayUrl}
            </div>
            {item.data.highlight && (
              <div className="mt-3 border-y border-[#1b1b19]/15 py-2 font-mono text-[10.5px] font-bold text-[#cb444d]">
                {item.data.highlight}
              </div>
            )}
            <p className="mt-3 font-serif text-[14.5px] leading-relaxed text-[#1b1b19]/90">
              {item.data.summary}
            </p>
            <div className="mt-3">
              <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#1b1b19]/55">
                Backend &amp; Architecture Ownership
              </div>
              <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-[#1b1b19]/82">
                {item.data.backendRole}
              </p>
            </div>
            <a
              href={item.data.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1b1b19] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f2eee5] hover:bg-[#3d51ec]"
            >
              Visit Live Site <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {item.kind === 'project' && (
          <div>
            <div className="font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#3d51ec] uppercase">
              Software Project · Open Source
            </div>
            <h3 className="mt-1.5 font-display text-3xl font-extrabold text-[#1b1b19] leading-tight pr-8">
              {item.data.name}
            </h3>
            <p className="mt-0.5 font-serif text-sm italic text-[#1b1b19]/75">
              {item.data.subtitle}
            </p>
            <div className="mt-3 font-mono text-[10px] font-bold text-[#1b1b19]/70">
              {item.data.stack.join(' · ')}
            </div>
            <p className="mt-3 font-serif text-[14px] leading-relaxed text-[#1b1b19]/90">
              {item.data.description}
            </p>
            <ul className="mt-3 space-y-1.5 font-serif text-[13px] leading-snug text-[#1b1b19]/82">
              {item.data.highlights.map((h, i) => (
                <li key={i}>• {h}</li>
              ))}
            </ul>
            <a
              href={item.data.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1b1b19] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f2eee5] hover:bg-[#3d51ec]"
            >
              View on GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
