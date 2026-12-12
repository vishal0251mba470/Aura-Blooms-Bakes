import { useState } from 'react';
import { Check, Plus, Sprout } from 'lucide-react';
import type { ProductItem, ProductVariant } from '../data/catalog';

interface ProductCardProps {
  product: ProductItem;
  onSelectProduct: (product: ProductItem) => void;
  onQuickAdd: (product: ProductItem, variant: ProductVariant) => void;
}

export function ProductCard({ product, onSelectProduct, onQuickAdd }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const defaultVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, defaultVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group bg-surface border border-border-hairline rounded-lg overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(20,26,22,0.12)]">
      {/* Image taking ~68% of card focus */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        aria-label={`View details for ${product.name}`}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-subtle">
            <Sprout className="w-8 h-8 text-accent mb-2" aria-hidden="true" />
            <span className="font-display text-lg text-ink">{product.name}</span>
          </div>
        )}
      </button>

      {/* Card body with strict baseline alignment */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-ink-subtle uppercase tracking-wider mb-1.5">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{product.leadTime}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span className="text-accent font-medium">{product.tag}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-sans text-base font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="text-sm text-ink-muted leading-relaxed mt-1.5 line-clamp-2">
            {product.shortNote}
          </p>
        </div>

        <div className="pt-3 border-t border-border-hairline flex items-center justify-between gap-3">
          <div>
            <span className="text-[15px] font-semibold text-ink tabular-nums">
              ${defaultVariant.price}
            </span>
            <span className="text-xs text-ink-subtle ml-1.5">{defaultVariant.label.split(' ')[0]}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="px-3 py-2 min-h-[40px] text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Options
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                justAdded
                  ? 'bg-accent-soft text-accent border border-accent/30'
                  : 'bg-accent text-white hover:bg-accent-hover'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
