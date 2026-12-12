import { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import type { ProductItem, ProductVariant } from '../data/catalog';

export interface CartItem {
  key: string;
  product: ProductItem;
  variant: ProductVariant;
  quantity: number;
}

interface ConfirmedOrder {
  orderNumber: string;
  items: CartItem[];
  fulfillment: 'delivery' | 'pickup';
  date: string;
  customerName: string;
  phone: string;
  address?: string;
  postalCode?: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 120;
const DELIVERY_FEE = 14;

function CartThumbnail({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);
  if (hasError) {
    return (
      <div className="w-20 h-20 rounded-md bg-surface-subtle border border-border-hairline shrink-0 flex items-center justify-center text-accent">
        <ShoppingBag className="w-5 h-5" aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-20 h-20 rounded-md object-cover bg-surface-subtle border border-border-hairline shrink-0"
    />
  );
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    fulfillment === 'pickup' || items.length === 0 || qualifiesFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !preferredDate) {
      setFormError('Please enter your name, phone number, and preferred date.');
      return;
    }
    if (fulfillment === 'delivery' && (!address.trim() || !postalCode.trim())) {
      setFormError('Please provide your street address and postal code for local courier delivery.');
      return;
    }

    setFormError('');
    const orderNum = `AB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      items: [...items],
      fulfillment,
      date: preferredDate,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      postalCode: fulfillment === 'delivery' ? postalCode.trim() : undefined,
      subtotal,
      deliveryFee,
      total,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md bg-surface h-full shadow-2xl border-l border-border-hairline flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-border-hairline flex items-center justify-between">
          <h2 className="font-display text-2xl font-medium text-ink">
            {step === 'bag' && 'Your Order Bag'}
            {step === 'checkout' && 'Delivery & Verification'}
            {step === 'confirmed' && 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 rounded-lg bg-accent-soft border border-accent/20 space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-sm font-semibold">
                    Order #{confirmedOrder.orderNumber} Confirmed &mdash; Preparing Your Order
                  </p>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  We have reserved your items for{' '}
                  <span className="font-medium text-ink">
                    {confirmedOrder.fulfillment === 'delivery'
                      ? 'Local Courier Delivery'
                      : 'Atelier Studio Pickup'}
                  </span>{' '}
                  on <span className="font-medium text-ink tabular-nums">{confirmedOrder.date}</span>.
                  Payment is collected upon delivery or at studio pickup.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                  Receipt Summary
                </h3>
                <ul className="divide-y divide-border-hairline border-y border-border-hairline">
                  {confirmedOrder.items.map((item) => (
                    <li key={item.key} className="py-3 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-ink">
                          {item.quantity}&times; {item.product.name}
                        </p>
                        <p className="text-xs text-ink-muted">{item.variant.label}</p>
                      </div>
                      <span className="font-medium text-ink tabular-nums">
                        ${(item.variant.price * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5 text-sm pt-2">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${confirmedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>
                      {confirmedOrder.fulfillment === 'delivery' ? 'Local Courier' : 'Atelier Pickup'}
                    </span>
                    <span className="tabular-nums">
                      {confirmedOrder.deliveryFee === 0
                        ? 'Complimentary'
                        : `$${confirmedOrder.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-ink pt-2 border-t border-border-hairline">
                    <span>Total Due on Receipt</span>
                    <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-ink-muted space-y-1 pt-2 border-t border-border-hairline">
                <p>
                  <strong className="text-ink">Recipient:</strong> {confirmedOrder.customerName} (
                  {confirmedOrder.phone})
                </p>
                {confirmedOrder.address && (
                  <p>
                    <strong className="text-ink">Address:</strong> {confirmedOrder.address},{' '}
                    {confirmedOrder.postalCode}
                  </p>
                )}
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-12 h-12 rounded-full bg-surface-subtle flex items-center justify-center text-ink-muted">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-2xl text-ink">Your bag is empty</p>
                <p className="text-sm text-ink-muted max-w-[28ch]">
                  Explore morning pastries, celebration cakes, and sculptural floral bowls.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[40px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors cursor-pointer"
              >
                Browse Creations
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-6">
              {/* Free delivery threshold */}
              <div className="p-3.5 rounded-md bg-surface-subtle border border-border-hairline text-xs text-ink-muted">
                {qualifiesFreeDelivery ? (
                  <p className="font-medium text-accent">
                    Your order qualifies for complimentary local courier delivery.
                  </p>
                ) : (
                  <p>
                    Add <span className="font-semibold text-ink tabular-nums">${remainingForFree}</span>{' '}
                    more for complimentary local courier delivery (free studio pickup always available).
                  </p>
                )}
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-border-hairline">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <CartThumbnail src={item.product.image} alt={item.product.imageAlt} />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-ink leading-snug">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-ink-muted mt-0.5">{item.variant.label}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-1.5 text-ink-subtle hover:text-ink transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-border-hairline rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-ink tabular-nums">
                          ${(item.variant.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-5">
              {/* Fulfillment Switch */}
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  Fulfillment Method
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-surface-subtle rounded-md border border-border-hairline">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    Local Courier ({qualifiesFreeDelivery ? 'Free' : `$${DELIVERY_FEE}`})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    Studio Pickup (Free)
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-ink mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-medium text-ink mb-1">
                      Phone Number
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(415) 555-0192"
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-date" className="block text-xs font-medium text-ink mb-1">
                      Preferred Date
                    </label>
                    <input
                      id="chk-date"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' ? (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label htmlFor="chk-addr" className="block text-xs font-medium text-ink mb-1">
                        Street Address
                      </label>
                      <input
                        id="chk-addr"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="480 Octavia St, Apt 4"
                        className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-zip" className="block text-xs font-medium text-ink mb-1">
                        Postal Code
                      </label>
                      <input
                        id="chk-zip"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="94102"
                        className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink tabular-nums placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-md bg-surface-subtle border border-border-hairline text-xs text-ink-muted">
                    Pickup Location: <strong className="text-ink">142 Mercer Lane, Suite B</strong> (Ready
                    between 09:00 and 16:30 on your selected date).
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-md bg-surface-subtle border border-border-hairline text-xs text-ink-muted space-y-1">
                <p className="font-medium text-ink">Payment Terms: Pay on Delivery or Pickup</p>
                <p>
                  No upfront card charge required. Settle via contactless card or cash upon handoff.
                </p>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-border-hairline bg-canvas space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-ink">${subtotal.toFixed(2)}</span>
              </div>
              {step === 'checkout' && (
                <div className="flex justify-between text-ink-muted">
                  <span>{fulfillment === 'delivery' ? 'Local Courier' : 'Studio Pickup'}</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Complimentary' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-ink pt-1.5 border-t border-border-hairline">
                <span>{step === 'checkout' ? 'Total Due' : 'Estimated Subtotal'}</span>
                <span className="tabular-nums">
                  ${(step === 'checkout' ? total : subtotal).toFixed(2)}
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-5 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Proceed to Order Details
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 min-h-[44px] text-sm font-medium text-ink-muted hover:text-ink border border-border-hairline bg-surface rounded-md transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 px-5 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Confirm Order (${total.toFixed(2)})
                </button>
              </div>
            )}
          </div>
        )}

        {step === 'confirmed' && (
          <div className="px-6 py-5 border-t border-border-hairline bg-canvas">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 px-5 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors cursor-pointer"
            >
              Return to Atelier
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
