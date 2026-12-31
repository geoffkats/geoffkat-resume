import { useEffect, useRef, useState } from 'react';

function detectLabel(target: EventTarget | null): string | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest('a, button, [role="button"], [data-cursor]');
  if (!el) return null;
  if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
    return null;
  }

  const explicit = el.getAttribute('data-cursor');
  if (explicit) return explicit;

  const aria = (el.getAttribute('aria-label') || '').toLowerCase();
  const title = (el.getAttribute('title') || '').toLowerCase();
  const text = (el.textContent || '').trim().toLowerCase();

  if (aria.includes('open kato') || text.includes('click to open')) return 'OPEN';
  if (aria.includes('return to front') || title.includes('front cover')) return 'COVER';
  if (aria.includes('previous')) return 'PREV';
  if (aria.includes('next')) return 'NEXT';
  if (aria.includes('close')) return 'CLOSE';
  if (title.includes('inspect') || aria.includes('inspect')) return 'STAMP';
  if (text.includes('full cv') || text.includes('print') || text.includes('pdf')) return 'PDF';
  if (text.includes('@') || text.includes('+256') || aria.includes('copy')) return 'COPY';
  if (el.tagName === 'A' && el.getAttribute('target') === '_blank') return 'LINK';
  if (el.tagName === 'A' || el.tagName === 'BUTTON') return 'VIEW';

  return null;
}

export function PassportCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine) return;

    setEnabled(true);
    document.documentElement.classList.add('passport-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const tick = () => {
      const ease = reduced ? 1 : 0.2;
      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const nextLabel = detectLabel(e.target);
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('passport-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isActive = Boolean(label);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none no-print transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Trailing contextual stamp ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-150 ease-out ${
            isActive
              ? 'h-12 w-12 border-2 border-[#f2ce4e] bg-[#16201c]/90 text-[#f2ce4e] shadow-[0_6px_18px_rgba(0,0,0,0.32)]'
              : 'h-7 w-7 border border-[#f2eee5]/80 bg-[#1b1b19]/10 shadow-[0_0_0_1px_rgba(27,27,25,0.28)]'
          } ${pressed ? 'scale-85' : 'scale-100'}`}
        >
          {isActive && (
            <span className="font-mono text-[8px] font-bold tracking-[0.12em] uppercase leading-none">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Crisp center precision dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`rounded-full transition-all duration-120 ${
            isActive
              ? 'h-0 w-0 opacity-0'
              : pressed
                ? 'h-2.5 w-2.5 bg-[#f2ce4e] shadow-[0_0_0_1px_rgba(27,27,25,0.5)]'
                : 'h-1.5 w-1.5 bg-[#f2ce4e] shadow-[0_0_0_1px_rgba(27,27,25,0.55)]'
          }`}
        />
      </div>
    </div>
  );
}
