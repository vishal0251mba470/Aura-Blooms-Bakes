import { useState } from 'react';
import { ArrowRight, Sprout } from 'lucide-react';
import { ATELIER_PILLARS, HERO_IMAGE } from '../data/catalog';

interface HeroSectionProps {
  onBrowseCollection: () => void;
}

export function HeroSection({ onBrowseCollection }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-border-hairline bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
        {/* Split-screen 2-column hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-4">
                Patisserie Atelier &middot; Botanical Studio
              </p>
              <h1 className="font-display text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-ink text-balance mb-6">
                Pastries Baked at Dawn, Blooms Arranged by Hand
              </h1>
              <p className="text-base leading-relaxed text-ink-muted max-w-[44ch] mb-8">
                Aura Blooms &amp; Bakes pairs small-batch sourdough viennoiserie and botanical
                celebration cakes with seasonal floral vessels designed for quiet gatherings and
                refined tables.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onBrowseCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#bespoke"
                className="text-sm font-medium text-ink hover:text-accent underline underline-offset-4 decoration-border-hairline hover:decoration-accent transition-colors py-2 whitespace-nowrap shrink-0"
              >
                Commission Event Styling
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[300px] lg:min-h-[440px] rounded-lg overflow-hidden bg-surface-subtle border border-border-hairline">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Artisanal two-tier buttercream cake garnished with fresh figs and white roses beside a stoneware floral arrangement"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-surface-subtle">
                  <Sprout className="w-10 h-10 text-accent mb-3" aria-hidden="true" />
                  <p className="font-display text-2xl text-ink">Aura Blooms &amp; Bakes</p>
                  <p className="text-sm text-ink-muted mt-1">
                    Seasonal Patisserie &amp; Floral Tablescapes
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio pillars strip below the hero split */}
        <div className="mt-12 pt-8 border-t border-border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ATELIER_PILLARS.map((pillar) => (
            <div key={pillar.label} className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                {pillar.label}
              </p>
              <p className="text-base font-semibold text-ink tabular-nums">{pillar.value}</p>
              <p className="text-sm text-ink-muted">{pillar.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
