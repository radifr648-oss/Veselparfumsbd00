import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Instagram,
  MessageCircle,
  Globe,
} from 'lucide-react';
import {
  FRAGRANCES,
  INSTAGRAM_HANDLE,
  SOCIAL_LINKS,
  VOYAGE_FILTERS,
  WHATSAPP_URL,
  type Fragrance,
  type VoyageId,
} from './data/fragrances';
import { FragranceArtwork } from './components/FragranceArtwork';
import { FragranceDrawer } from './components/FragranceDrawer';

function SocialIcon({ id }: { id: 'whatsapp' | 'instagram' | 'facebook' }) {
  if (id === 'whatsapp') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0a3630] text-[#45d9a8]">
        <MessageCircle className="h-5 w-5" />
      </div>
    );
  }
  if (id === 'instagram') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#381f36] text-[#f08bc2]">
        <Instagram className="h-5 w-5" />
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#162d50] text-[#78b4fa]">
      <Globe className="h-5 w-5" />
    </div>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<'all' | VoyageId>('all');
  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance | null>(null);
  const [copiedHandle, setCopiedHandle] = useState(false);

  const visibleFragrances =
    activeFilter === 'all'
      ? FRAGRANCES
      : FRAGRANCES.filter((item) => item.voyageId === activeFilter);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(INSTAGRAM_HANDLE);
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      setCopiedHandle(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080d19] text-[#f5eee5] flex flex-col">
      {/* Top Bar Contract: 3 zones, single row, whitespace-nowrap */}
      <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#080d19]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="font-display text-2xl font-medium tracking-[0.26em] text-[#e8b77a] whitespace-nowrap shrink-0"
          >
            VESEL
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-sm text-[#b5c0d2]"
          >
            <a
              href="#collection"
              className="hover:text-[#f5eee5] transition-colors whitespace-nowrap shrink-0"
            >
              Collection
            </a>
            <a
              href="#voyage"
              className="hover:text-[#f5eee5] transition-colors whitespace-nowrap shrink-0"
            >
              The Voyage
            </a>
            <a
              href="#connect"
              className="hover:text-[#f5eee5] transition-colors whitespace-nowrap shrink-0"
            >
              Connect
            </a>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#e8b77a]/45 bg-[#e8b77a]/10 px-4 py-2 text-xs font-medium tracking-wide text-[#f4d4a8] hover:bg-[#e8b77a] hover:text-[#080d19] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Order on WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7 text-center lg:text-left">
                <p className="text-xs tracking-[0.38em] text-[#adb8ca] uppercase mb-5">
                  VESEL Parfums
                </p>
                <h1
                  className="font-display font-normal text-[#e8b77a] leading-[1.05] tracking-[0.02em]"
                  style={{
                    fontSize: 'clamp(2.75rem, 5.4vw, 4.5rem)',
                    textWrap: 'balance',
                  }}
                >
                  Every Scent, <span className="italic text-[#f3d9b8]">a Voyage</span>
                </h1>
                <div
                  className="mx-auto lg:mx-0 my-7 h-px w-24 bg-gradient-to-r from-[#d39b60] via-[#e8b77a]/60 to-transparent"
                  aria-hidden="true"
                />
                <p className="mx-auto lg:mx-0 max-w-xl text-[15px] sm:text-base leading-[1.8] text-[#bcc6d6]">
                  Some voyages cross oceans. Others travel through memories, emotions and
                  imagination. Welcome aboard VESEL — where every fragrance carries a story,
                  and every scent begins a voyage.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <a
                    href="#collection"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#e8b77a] px-6 py-3 text-sm font-medium text-[#080d19] hover:bg-[#f1c996] transition-colors whitespace-nowrap"
                  >
                    <span>Explore the Collection</span>
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </a>
                  <a
                    href="#connect"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-white/15 px-6 py-3 text-sm text-[#dbe2ee] hover:border-[#e8b77a]/50 hover:text-[#f5eee5] transition-colors whitespace-nowrap"
                  >
                    <span>Connect With Us</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <figure className="relative w-full max-w-[380px] rounded-2xl bg-white p-4 sm:p-5 shadow-[0_24px_80px_rgba(183,123,58,0.18)] ring-1 ring-white/15">
                  <img
                    src="/assets/vesel-logo.webp"
                    alt="VESEL Parfums ship logo and Every Scent, a Voyage artwork"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-contain rounded-xl"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Collection Section: Three Scents. Three Journeys. */}
        <section id="collection" className="scroll-mt-16 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.22em] text-[#d39b60] mb-3">
                  Signature Trio
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-normal text-[#f5eee5] tracking-[0.01em]"
                  style={{ textWrap: 'balance' }}
                >
                  Three Scents. Three Journeys.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#aeb8c9]">
                  Meet the three signature fragrances of VESEL Parfums. Each one is made for a
                  different mood, moment and destination.
                </p>
              </div>

              {/* Interactive segmented filter control */}
              <div
                role="tablist"
                aria-label="Filter fragrances by voyage"
                className="inline-flex items-center self-start md:self-auto gap-1 rounded-lg border border-white/10 bg-[#0e1526] p-1"
              >
                {VOYAGE_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#e8b77a] text-[#080d19]'
                          : 'text-[#aeb8c9] hover:text-[#f5eee5]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`grid gap-7 ${
                visibleFragrances.length === 1
                  ? 'grid-cols-1 max-w-md'
                  : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {visibleFragrances.map((fragrance) => (
                <article
                  key={fragrance.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0e1526] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e8b77a]/45"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedFragrance(fragrance)}
                    className="block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8b77a]"
                    aria-label={`View details for ${fragrance.name}`}
                  >
                    <FragranceArtwork
                      fragrance={fragrance}
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-[11px] tracking-[0.2em] text-[#d39b60] tabular-nums mb-3">
                      {fragrance.index} · {fragrance.voyageLabel}
                    </div>
                    <h3 className="font-display text-3xl font-medium text-[#f5eee5] leading-tight">
                      {fragrance.name}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[#b4bfd1] flex-1">
                      {fragrance.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                      <span className="text-[11px] tracking-[0.1em] text-[#d39b60]">
                        {fragrance.occasionLine}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedFragrance(fragrance)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#f5eee5] hover:text-[#e8b77a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Explore</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Story Interlude */}
        <section
          id="voyage"
          className="scroll-mt-16 border-y border-white/[0.06] bg-[#0b1120] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xs tracking-[0.24em] text-[#d39b60] mb-4">
                The House Philosophy
              </p>
              <h2 className="font-display italic text-3xl sm:text-4xl font-normal text-[#f2dfca] leading-snug">
                “Where every fragrance carries a story, and every scent begins a voyage.”
              </h2>
              <div
                className="mx-auto my-8 h-px w-48 bg-gradient-to-r from-transparent via-[#d39b60]/70 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
              {FRAGRANCES.map((fragrance) => (
                <div
                  key={fragrance.id}
                  className="flex flex-col border-t border-white/10 pt-6"
                >
                  <span className="text-xs tracking-[0.2em] text-[#d39b60] tabular-nums mb-2">
                    {fragrance.index}. {fragrance.voyageLabel}
                  </span>
                  <h3 className="font-display text-2xl text-[#f5eee5] mb-2">
                    {fragrance.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#a8b4c8]">
                    {fragrance.moodNote} Best suited for{' '}
                    {fragrance.occasions.join(', ').toLowerCase()}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedFragrance(fragrance)}
                    className="mt-4 self-start text-xs font-medium text-[#e8b77a] hover:text-[#f4d4a8] transition-colors cursor-pointer"
                  >
                    Open scent profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Connect With Us Section */}
        <section id="connect" className="scroll-mt-16 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.24em] text-[#d39b60] mb-3">
                Community & Orders
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#f5eee5]">
                Connect With Us
              </h2>
              <p className="mt-3 text-[15px] text-[#aeb8c9]">
                Reach VESEL Parfums directly for new drops, restocks, inquiries, and orders.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 rounded-xl border border-white/10 bg-[#0e1526] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e8b77a]/55"
                >
                  <SocialIcon id={social.id} />
                  <div className="min-w-0 flex-1">
                    <strong className="block text-base sm:text-lg font-medium text-[#f5eee5] group-hover:text-[#f3d4a9] transition-colors">
                      {social.title}
                    </strong>
                    <span className="block text-sm text-[#9eacc2] mt-0.5 truncate">
                      {social.subtitle}
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-[#adb8ca] group-hover:text-[#e8b77a] transition-colors whitespace-nowrap shrink-0">
                    <span>{social.actionLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                  <ChevronRight className="h-5 w-5 sm:hidden text-[#8292ad] shrink-0" />
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-[#9aa8bd]">
              <span>Instagram handle:</span>
              <button
                type="button"
                onClick={handleCopyHandle}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0e1526] px-3 py-1.5 text-xs font-medium text-[#e8b77a] hover:border-[#e8b77a]/50 transition-colors cursor-pointer"
              >
                {copiedHandle ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied {INSTAGRAM_HANDLE}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#060a14] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-xl tracking-[0.26em] text-[#e8b77a]">
              VESEL PARFUMS
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] text-[#7b8ba6]">
              Every Scent, a Voyage
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#8e9db6]">
            <a href="#collection" className="hover:text-[#f5eee5] transition-colors">
              Collection
            </a>
            <a href="#voyage" className="hover:text-[#f5eee5] transition-colors">
              The Voyage
            </a>
            <a href="#connect" className="hover:text-[#f5eee5] transition-colors">
              Connect
            </a>
            <span className="hidden sm:inline text-[#4a5871]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">© 2026 VESEL Parfums</span>
          </div>
        </div>
      </footer>

      <FragranceDrawer
        fragrance={selectedFragrance}
        onClose={() => setSelectedFragrance(null)}
        onSelect={setSelectedFragrance}
      />
    </div>
  );
}
