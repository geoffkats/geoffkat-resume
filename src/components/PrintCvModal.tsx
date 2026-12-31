import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PRODUCTION_SYSTEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/cvData';

export function PrintCvModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/65 p-3 sm:p-6 backdrop-blur-[2px] print-only"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Printable Full CV"
    >
      <div
        className="relative my-2 w-full max-w-[820px] rounded-[12px] bg-white text-[#1a1a18] shadow-2xl print-only"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top toolbar hidden on print */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 rounded-t-[12px] border-b border-[#1a1a18]/12 bg-[#f7f5f0] px-5 py-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1a1a18]">
            Kato Geoffrey — Complete ATS Resume
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#233780] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#3d51ec]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close printable CV"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-[#1a1a18]/10 text-[#1a1a18] hover:bg-[#1a1a18]/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean editorial resume document */}
        <div className="p-6 sm:p-10 space-y-6">
          {/* Header block echoing PDF CV */}
          <div className="rounded-[6px] bg-[#213b5c] px-6 py-5 text-white">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-wide uppercase">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 font-serif text-base text-[#dbe7f5]">
              Senior Full-Stack &amp; Python Backend Engineer
            </p>
            <p className="mt-1 font-mono text-[10px] text-[#cfe0f5]/90">
              {PROFILE.tagline} · {PROFILE.span}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-white">
              <span>{PROFILE.email}</span>
              <span>{PROFILE.phone}</span>
              <span>{PROFILE.location}</span>
              <span>{PROFILE.githubDisplay}</span>
              <span>{PROFILE.linkedinDisplay}</span>
              <span>{PROFILE.credlyDisplay}</span>
            </div>
          </div>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Professional Summary
            </h2>
            <p className="mt-2 font-serif text-[13.5px] leading-relaxed text-[#1f2933]">
              {PROFILE.summary}
            </p>
          </section>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Technical Skills
            </h2>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-3 text-[12.5px]">
              {SKILL_GROUPS.map((g) => (
                <div key={g.title}>
                  <div className="font-display text-sm font-bold text-[#1a1a18]">
                    {g.title}
                  </div>
                  <div className="font-serif text-[#334155]">
                    {g.items.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-[#1a1a18]">
                      {exp.role} · {exp.organization}
                    </h3>
                    <span className="font-mono text-[10px] font-bold text-[#213b5c]">
                      {exp.period}
                    </span>
                  </div>
                  <div className="font-mono text-[9.5px] text-[#52606d]">
                    {exp.kind} · {exp.location}
                  </div>
                  <ul className="mt-1.5 space-y-1 font-serif text-[13px] leading-snug text-[#1f2933]">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Live Production Systems ({PRODUCTION_SYSTEMS.length})
            </h2>
            <table className="mt-2.5 w-full border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#cbd5e1] font-mono text-[9px] uppercase tracking-wider text-[#475569]">
                  <th className="py-1.5 pr-3">System</th>
                  <th className="py-1.5 pr-3">Live URL</th>
                  <th className="py-1.5">What It Runs</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTION_SYSTEMS.map((s) => (
                  <tr key={s.id} className="border-b border-[#e2e8f0] font-serif">
                    <td className="py-1.5 pr-3 font-semibold text-[#1a1a18] whitespace-nowrap">
                      {s.name}
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-[10px] text-[#213b5c] whitespace-nowrap">
                      {s.displayUrl}
                    </td>
                    <td className="py-1.5 text-[#334155]">{s.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Selected Projects ({PROFILE.repoCount} public repositories)
            </h2>
            <div className="mt-2.5 space-y-3">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="font-display text-base font-extrabold text-[#1a1a18]">
                    {p.name} — {p.subtitle}
                  </div>
                  <div className="font-mono text-[9.5px] text-[#213b5c]">
                    {p.stack.join(' · ')} · {p.displayUrl}
                  </div>
                  <p className="mt-0.5 font-serif text-[12.5px] text-[#1f2933]">
                    {p.description} {p.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b-2 border-[#213b5c] pb-1 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#213b5c]">
              Education &amp; Certifications
            </h2>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                {EDUCATION.map((e) => (
                  <div key={e.id}>
                    <div className="font-display text-base font-bold text-[#1a1a18]">
                      {e.title}
                    </div>
                    <div className="font-serif text-[12.5px] text-[#334155]">
                      {e.issuer} · {e.year}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="space-y-1 font-serif text-[12.5px] text-[#1f2933]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    • {c.title} — {c.issuer} | {c.year}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
