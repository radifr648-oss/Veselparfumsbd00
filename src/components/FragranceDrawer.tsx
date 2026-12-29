import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { FRAGRANCES, WHATSAPP_URL, type Fragrance } from '../data/fragrances';
import { FragranceArtwork } from './FragranceArtwork';

interface FragranceDrawerProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onSelect: (fragrance: Fragrance) => void;
}

export function FragranceDrawer({ fragrance, onClose, onSelect }: FragranceDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = fragrance !== null;

  useEffect(() => {
    if (!isOpen) return;
    const returnFocusTo = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => returnFocusTo?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panelRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', trapFocus);
    return () => window.removeEventListener('keydown', trapFocus);
  }, [isOpen]);

  useEffect(() => {
    if (!fragrance) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const currentIndex = FRAGRANCES.findIndex((item) => item.id === fragrance.id);
        const next = FRAGRANCES[(currentIndex + 1) % FRAGRANCES.length];
        onSelect(next);
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = FRAGRANCES.findIndex((item) => item.id === fragrance.id);
        const prev = FRAGRANCES[(currentIndex - 1 + FRAGRANCES.length) % FRAGRANCES.length];
        onSelect(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fragrance, onClose, onSelect]);

  if (!fragrance) return null;

  const currentIndex = FRAGRANCES.findIndex((item) => item.id === fragrance.id);
  const prevFragrance = FRAGRANCES[(currentIndex - 1 + FRAGRANCES.length) % FRAGRANCES.length];
  const nextFragrance = FRAGRANCES[(currentIndex + 1) % FRAGRANCES.length];

  const horizonSteps = [
    { key: 'morning', label: 'Morning', active: fragrance.horizonActive.morning },
    { key: 'day', label: 'Daytime', active: fragrance.horizonActive.day },
    { key: 'evening', label: 'Evening', active: fragrance.horizonActive.evening },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-fragrance-title"
    >
      <div
        className="drawer-backdrop fixed inset-0 bg-[#04070e]/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside ref={panelRef} className="drawer-panel relative z-10 flex h-full w-full max-w-lg flex-col bg-[#0c1322] border-l border-[#e8b77a]/20 overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0c1322]/95 px-6 py-4 backdrop-blur-sm">
          <span className="text-xs tracking-[0.18em] text-[#d39b60] tabular-nums whitespace-nowrap shrink-0">
            {fragrance.index} · {fragrance.voyageLabel}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md text-[#b5c0d2] hover:bg-white/5 hover:text-[#f5eee5] transition-colors cursor-pointer"
            aria-label="Close fragrance details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <FragranceArtwork fragrance={fragrance} />

        <div className="flex flex-1 flex-col gap-7 px-6 py-7 sm:px-8">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#adb8ca] mb-2">
              {fragrance.profile}
            </p>
            <h2
              id="drawer-fragrance-title"
              className="font-display text-4xl font-medium text-[#f5eee5] tracking-tight"
            >
              {fragrance.name}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#c6cfde]">
              {fragrance.description}
            </p>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs tracking-[0.16em] text-[#d39b60] mb-3">
              Character
            </h3>
            <p className="font-display italic text-xl text-[#f0dec6]">
              “{fragrance.moodNote}”
            </p>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs tracking-[0.16em] text-[#d39b60] mb-4">
              Recommended Moments
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#dbe2ee]">
              {fragrance.occasions.map((occasion, idx) => (
                <span key={occasion} className="inline-flex items-center gap-3">
                  <span>{occasion}</span>
                  {idx < fragrance.occasions.length - 1 && (
                    <span className="text-[#d39b60]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs tracking-[0.16em] text-[#d39b60] mb-4">
              Time of Day
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {horizonSteps.map((step) => (
                <div key={step.key} className="flex flex-col gap-2">
                  <div
                    className={`h-1 rounded-full transition-colors ${
                      step.active ? 'bg-[#e8b77a]' : 'bg-white/10'
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      step.active ? 'text-[#f5eee5] font-medium' : 'text-[#6c7b95]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 pt-6 flex flex-col gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#e8b77a] px-6 py-3.5 text-sm font-medium text-[#080d19] hover:bg-[#f0c792] transition-colors whitespace-nowrap"
            >
              <span>Order or Inquire on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
            <p className="text-center text-xs text-[#95a4bd]">
              Drops, restocks, and direct orders are handled through our WhatsApp Community.
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <button
                type="button"
                onClick={() => onSelect(prevFragrance)}
                className="inline-flex items-center gap-2 py-2 text-xs text-[#adb8ca] hover:text-[#e8b77a] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prevFragrance.name}</span>
              </button>
              <button
                type="button"
                onClick={() => onSelect(nextFragrance)}
                className="inline-flex items-center gap-2 py-2 text-xs text-[#adb8ca] hover:text-[#e8b77a] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{nextFragrance.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
