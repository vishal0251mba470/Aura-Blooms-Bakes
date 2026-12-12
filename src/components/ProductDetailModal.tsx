import { useState, useEffect } from 'react';
import { X, Minus, Plus, Sprout } from 'lucide-react';
import type { ProductItem, ProductVariant } from '../data/catalog';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setImgError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleSubmit = () => {
    onAddToCart(product, activeVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-surface border border-border-hairline rounded-lg overflow-hidden shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-surface/90 text-ink hover:bg-surface-subtle border border-border-hairline transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left media gallery */}
          <div className="md:col-span-6 bg-surface-subtle min-h-[280px] md:min-h-[460px]">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Sprout className="w-10 h-10 text-accent mb-2" aria-hidden="true" />
                <p className="font-display text-xl text-ink">{product.name}</p>
              </div>
            )}
          </div>

          {/* Right contiguous purchase module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-subtle pr-8">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{product.leadTime}</span>
              </div>

              <h2 id="pdp-title" className="font-display text-3xl font-medium text-ink leading-tight">
                {product.name}
              </h2>

              <p className="text-xl font-semibold text-ink tabular-nums">
                ${activeVariant.price}
              </p>

              <p className="text-sm text-ink-muted leading-relaxed">{product.description}</p>

              {/* Variant Selector */}
              <div className="pt-2">
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2.5">
                  Select Format
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex items-center justify-between px-4 py-3 text-left rounded-md border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-accent bg-accent-soft text-ink'
                            : 'border-border-hairline bg-surface hover:bg-surface-subtle text-ink'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium">{variant.label}</p>
                          <p className="text-xs text-ink-muted">{variant.detail}</p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">${variant.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ingredients & Care */}
              <div className="pt-3 border-t border-border-hairline space-y-2 text-xs text-ink-muted leading-relaxed">
                <p>
                  <strong className="font-semibold text-ink">Composition:</strong>{' '}
                  {product.ingredientsOrStems}
                </p>
                <p>
                  <strong className="font-semibold text-ink">Notes &amp; Care:</strong>{' '}
                  {product.allergensOrCare}
                </p>
              </div>
            </div>

            {/* Quantity & Add CTA */}
            <div className="pt-4 border-t border-border-hairline flex items-center gap-4">
              <div className="inline-flex items-center border border-border-hairline rounded-md bg-surface">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Add to Bag &mdash; ${(activeVariant.price * quantity).toFixed(0)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
