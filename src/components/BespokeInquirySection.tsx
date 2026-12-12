import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/catalog';

interface InquiryReceipt {
  reference: string;
  occasion: string;
  eventDate: string;
  guests: string;
  email: string;
}

export function BespokeInquirySection() {
  const [occasion, setOccasion] = useState('Intimate Dinner & Tablescape');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('25–50 Guests');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<InquiryReceipt | null>(null);

  const testimonial = CLIENT_TESTIMONIALS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !eventDate) {
      setError('Please complete your name, email address, and preferred event date.');
      return;
    }
    setError('');
    setSubmitted({
      reference: `INQ-${Math.floor(2000 + Math.random() * 8000)}`,
      occasion,
      eventDate,
      guests,
      email: email.trim(),
    });
  };

  return (
    <section id="bespoke" className="border-t border-border-hairline bg-surface py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Craftsmanship narrative + Attributable Proof */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                Craftsmanship &amp; Bespoke Styling
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink leading-tight text-balance">
                One Studio for Celebration Cakes and Architectural Florals
              </h2>
              <p className="text-base text-ink-muted leading-relaxed max-w-[54ch]">
                Most celebrations split dessert and floral design across separate studios, leading to
                clashing tones and staggered deliveries. At Aura Blooms &amp; Bakes, our pastry kitchen
                and floral bench share the same seasonal calendar—matching botanical infusions in our
                cakes with the exact stems arranged across your table.
              </p>
            </div>

            {/* Process steps without thick left borders or pill clutter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-wider text-accent tabular-nums">
                  01. Flavor &amp; Palette Brief
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Share your guest count, venue light, and culinary preferences for a unified menu
                  proposal.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-wider text-accent tabular-nums">
                  02. Coordinated Delivery
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Cakes, linen tapers, and ceramic vessels arrive in one temperature-controlled studio
                  dispatch.
                </p>
              </div>
            </div>

            {/* Attributable Testimonial (no border-l-4 cliché, clean top/bottom hairlines) */}
            <figure className="py-6 border-y border-border-hairline space-y-4">
              <blockquote className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <div>
                  <span className="font-semibold text-ink">{testimonial.author}</span>
                  <span aria-hidden="true"> &middot; </span>
                  <span>
                    {testimonial.role}, {testimonial.organization}
                  </span>
                </div>
                <span className="text-accent font-medium">{testimonial.outcome}</span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Working Bespoke Consultation Form */}
          <div className="lg:col-span-6 bg-canvas border border-border-hairline rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="flex items-center gap-2.5 text-accent">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Consultation Request Received
                  </h3>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Thank you. Your inquiry reference{' '}
                  <span className="font-semibold text-ink tabular-nums">#{submitted.reference}</span>{' '}
                  for <span className="font-medium text-ink">{submitted.occasion}</span> on{' '}
                  <span className="font-medium text-ink tabular-nums">{submitted.eventDate}</span> (
                  {submitted.guests}) has been logged. Our lead pastry chef and florist will reply to{' '}
                  <span className="font-medium text-ink">{submitted.email}</span> within 24 business
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setNotes('');
                  }}
                  className="px-5 py-2.5 min-h-[40px] text-xs font-medium text-ink bg-surface border border-border-hairline hover:bg-surface-subtle rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Commission a Celebration Table
                  </h3>
                  <p className="text-sm text-ink-muted">
                    Reserve bespoke multi-tier cakes and seasonal floral styling.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-occasion" className="block text-xs font-medium text-ink mb-1.5">
                      Occasion Type
                    </label>
                    <select
                      id="inq-occasion"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option>Intimate Dinner &amp; Tablescape</option>
                      <option>Micro-Wedding &amp; Tiered Cake</option>
                      <option>Gallery or Brand Gathering</option>
                      <option>Private Milestone Brunch</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-guests" className="block text-xs font-medium text-ink mb-1.5">
                      Estimated Guests
                    </label>
                    <select
                      id="inq-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option>10–25 Guests</option>
                      <option>25–50 Guests</option>
                      <option>50–100 Guests</option>
                      <option>100–180 Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-medium text-ink mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-date" className="block text-xs font-medium text-ink mb-1.5">
                      Event Date
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-ink mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label htmlFor="inq-notes" className="block text-xs font-medium text-ink mb-1.5">
                    Flavor &amp; Floral Palette Notes (Optional)
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Pistachio rose sponge, low stoneware bowls in ivory and sage..."
                    className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 min-h-[44px] text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Request Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
