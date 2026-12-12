import type { ProductCategory } from '../data/catalog';

interface FooterProps {
  onSelectCategory: (category: 'all' | ProductCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const scrollToCollection = (category: 'all' | ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border-hairline bg-canvas py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-border-hairline">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-display text-2xl font-medium text-ink">Aura Blooms &amp; Bakes</p>
            <p className="text-sm text-ink-muted leading-relaxed max-w-[38ch]">
              An independent patisserie kitchen and botanical design atelier crafting small-batch
              bakes and seasonal floral tablescapes.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
              Studio &amp; Hours
            </p>
            <p className="text-ink-muted">142 Mercer Lane, Suite B</p>
            <p className="text-ink-muted tabular-nums">Tuesday – Sunday, 07:30 – 17:00</p>
            <p className="text-ink-muted">Closed Mondays for floral foraging</p>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
              Atelier Menu
            </p>
            <ul className="space-y-2 text-ink-muted">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('all')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  All Creations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('bakes')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  Artisan Bakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('decor')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  Botanical Decor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('gifts')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  Gift Boxes
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">Contact</p>
            <p className="text-ink-muted">hello@aurabloomsbakes.com</p>
            <p className="text-ink-muted tabular-nums">(415) 555-0148</p>
            <a
              href="#bespoke"
              className="inline-block text-ink hover:text-accent underline underline-offset-4 decoration-border-hairline"
            >
              Event Inquiries
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-subtle">
          <p>&copy; {new Date().getFullYear()} Aura Blooms &amp; Bakes. All rights reserved.</p>
          <p>Local Studio Pickup &middot; Temperature-Controlled Courier</p>
        </div>
      </div>
    </footer>
  );
}
