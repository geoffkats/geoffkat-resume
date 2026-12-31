import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { ASSETS, PROFILE } from '../data/cvData';

export function ContactModal({
  open,
  onClose,
  onCopy,
}: {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}) {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  if (!open) return null;

  const waHref = `https://wa.me/${PROFILE.phone.replace(/[^\d]/g, '')}`;

  const copyField = (key: 'email' | 'phone', val: string, label: string) => {
    onCopy(val, label);
    setCopied(key);
    window.setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Kato Geoffrey"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-[16px] border-2 border-[#27386b] bg-[#f2eee5] paper-grain shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top postcard banner */}
        <div className="relative h-28 w-full overflow-hidden">
          <img
            src={ASSETS.postcardEntebbe}
            alt="Lake Victoria sunset in Entebbe, Uganda"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f1924]/88 via-[#1f1924]/35 to-[#1f1924]/55" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact card"
            className="absolute right-3.5 top-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#1b1b19]/65 text-[#f2eee5] hover:bg-[#1b1b19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-5 right-5 text-[#f8efe3]">
            <div className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#f2ce4e] uppercase">
              Direct Contact · {PROFILE.location}
            </div>
            <h3 className="font-display text-3xl font-extrabold leading-none tracking-tight">
              {PROFILE.displayName}
            </h3>
          </div>
        </div>

        {/* Contact actions */}
        <div className="p-5 sm:p-6 space-y-3">
          <p className="font-serif text-[13.5px] leading-snug text-[#1b1b19]/82">
            Available for senior full-stack, Python backend, and technical product engagements.
          </p>

          {/* Primary quick-reach buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="MAIL"
              className="flex flex-col items-center justify-center gap-1 rounded-lg bg-[#233780] px-2 py-2.5 text-[#f2eee5] transition-colors hover:bg-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
            >
              <Mail className="h-4 w-4" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                Email
              </span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              data-cursor="CHAT"
              className="flex flex-col items-center justify-center gap-1 rounded-lg bg-[#256b49] px-2 py-2.5 text-[#f2eee5] transition-colors hover:bg-[#1e573b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#256b49]"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                WhatsApp
              </span>
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              data-cursor="CALL"
              className="flex flex-col items-center justify-center gap-1 rounded-lg bg-[#1b1b19] px-2 py-2.5 text-[#f2eee5] transition-colors hover:bg-[#34342f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1b19]"
            >
              <Phone className="h-4 w-4" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                Call
              </span>
            </a>
          </div>

          {/* Copyable fields */}
          <div className="space-y-1.5 pt-2">
            <button
              type="button"
              onClick={() => copyField('email', PROFILE.email, 'Email copied to clipboard')}
              className="flex w-full cursor-pointer items-center justify-between border-y border-[#1b1b19]/15 py-2.5 text-left font-mono text-[11px] text-[#1b1b19] hover:text-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
            >
              <span className="truncate">{PROFILE.email}</span>
              {copied === 'email' ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-[#256b49]" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 opacity-50" />
              )}
            </button>
            <button
              type="button"
              onClick={() => copyField('phone', PROFILE.phone, 'Phone copied to clipboard')}
              className="flex w-full cursor-pointer items-center justify-between border-b border-[#1b1b19]/15 py-2.5 text-left font-mono text-[11px] text-[#1b1b19] hover:text-[#3d51ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d51ec]"
            >
              <span>{PROFILE.phone}</span>
              {copied === 'phone' ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-[#256b49]" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 opacity-50" />
              )}
            </button>
          </div>

          {/* Social / profile links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-[10px] font-bold text-[#3d51ec]">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.credly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              Credly <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
