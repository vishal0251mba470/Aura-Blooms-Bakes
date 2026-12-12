import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { ProductCategory } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: 'all' | ProductCategory) => void;
}

export function Navbar({ cartCount, onOpenCart, onSelectCategory }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateToCatalog = (category: 'all' | ProductCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
          Aura Blooms &amp; Bakes
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          <button
            type="button"
            onClick={() => navigateToCatalog('all')}
            className="hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('bakes')}
            className="hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Bakes
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('decor')}
            className="hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Decor
          </button>
          <a
            href="#bespoke"
            className="hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            Bespoke
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:bg-surface-subtle rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border-hairline bg-surface px-6 py-4 flex flex-col gap-3 text-sm font-medium text-ink-muted"
        >
          <button
            type="button"
            onClick={() => navigateToCatalog('all')}
            className="text-left py-2 hover:text-ink cursor-pointer"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('bakes')}
            className="text-left py-2 hover:text-ink cursor-pointer"
          >
            Bakes
          </button>
          <button
            type="button"
            onClick={() => navigateToCatalog('decor')}
            className="text-left py-2 hover:text-ink cursor-pointer"
          >
            Decor
          </button>
          <a
            href="#bespoke"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-ink"
          >
            Bespoke
          </a>
        </nav>
      )}
    </header>
  );
}
