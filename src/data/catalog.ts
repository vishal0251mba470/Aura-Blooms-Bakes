export type ProductCategory = 'bakes' | 'decor' | 'gifts';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  detail: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  leadTime: string;
  tag?: string;
  shortNote: string;
  description: string;
  ingredientsOrStems: string;
  allergensOrCare: string;
  image: string;
  imageAlt: string;
  variants: ProductVariant[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_aura_atelier_1797096482316.jpg';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pistachio-rose-cake',
    name: 'Pistachio & Rosewater Layer Cake',
    category: 'bakes',
    categoryLabel: 'Artisan Bakes',
    leadTime: '24h Notice',
    tag: 'Signature',
    shortNote: 'Bronte pistachio sponge, damask rosewater Swiss meringue, crushed nuts.',
    description:
      'Three tender tiers of stone-ground pistachio sponge layered with lightly whipped rosewater Swiss meringue buttercream and tart raspberry compote, finished with organic dried rose petals.',
    ingredientsOrStems:
      'Cultured butter, Bronte pistachios, organic damask rosewater, free-range eggs, raspberry preserve, unbleached pastry flour.',
    allergensOrCare: 'Contains tree nuts, dairy, eggs, and wheat. Best served at room temperature.',
    image: '/src/assets/images/bake_pistachio_rose_cake_1797096483817.jpg',
    imageAlt: 'Pistachio and rosewater layer cake garnished with crushed pistachios and dried rose petals on a stoneware pedestal',
    variants: [
      { id: '6-inch', label: '6-inch (Serves 8–10)', price: 78, detail: 'Three-layer celebration cake' },
      { id: '8-inch', label: '8-inch (Serves 14–16)', price: 112, detail: 'Grand table centerpiece cake' },
    ],
  },
  {
    id: 'cardamom-viennoiserie-box',
    name: 'Sourdough Croissant & Cardamom Box',
    category: 'bakes',
    categoryLabel: 'Artisan Bakes',
    leadTime: 'Same-Day',
    tag: 'Daily Bake',
    shortNote: '36-hour laminated croissants and braided green cardamom knots.',
    description:
      'Hand-laminated using Normandy-style cultured butter and our house levain, paired with Swedish-style knotted buns filled with freshly mortared green cardamom and Madagascar vanilla sugar.',
    ingredientsOrStems:
      'Organic heritage bread flour, cultured Normandy butter, wild sourdough starter, freshly ground green cardamom, whole milk.',
    allergensOrCare: 'Contains wheat and dairy. Warm at 170°C for 4 minutes before serving.',
    image: '/src/assets/images/bake_cardamom_pastries_1797096484308.jpg',
    imageAlt: 'Golden flaky sourdough croissants and braided cardamom buns dusted with vanilla sugar on a limestone platter',
    variants: [
      { id: 'box-6', label: 'Box of 6 Pastries', price: 34, detail: '3 croissants · 3 cardamom knots' },
      { id: 'box-12', label: 'Atelier Box of 12', price: 64, detail: '6 croissants · 6 cardamom knots' },
    ],
  },
  {
    id: 'roasted-fig-frangipane-tart',
    name: 'Roasted Black Fig & Frangipane Tart',
    category: 'bakes',
    categoryLabel: 'Artisan Bakes',
    leadTime: 'Same-Day',
    tag: 'Seasonal',
    shortNote: 'Caramelized mission figs, toasted almond cream, lemon thyme pastry.',
    description:
      'Crisp pate sucree shell baked with brown-butter almond frangipane, roasted black mission figs brushed with wildflower honey, and fresh garden lemon thyme.',
    ingredientsOrStems:
      'California black mission figs, blanched almond meal, cultured brown butter, wildflower honey, fresh lemon thyme.',
    allergensOrCare: 'Contains tree nuts (almonds), dairy, eggs, and wheat.',
    image: '/src/assets/images/bake_fig_frangipane_tart_1797096485136.jpg',
    imageAlt: 'Roasted black mission fig and almond frangipane tart garnished with thyme on a pale ceramic plate',
    variants: [
      { id: '9-inch', label: '9-inch Whole Tart', price: 56, detail: 'Serves 8 slices cleanly' },
      { id: 'petite-4', label: 'Set of 4 Tartlets', price: 42, detail: 'Individual 4-inch portions' },
    ],
  },
  {
    id: 'meadow-vessel-centerpiece',
    name: 'Hellebore & Ranunculus Stoneware Bowl',
    category: 'decor',
    categoryLabel: 'Botanical Decor',
    leadTime: '24h Notice',
    tag: 'Signature',
    shortNote: 'White ranunculus, sage hellebores, sweet pea, and silver eucalyptus.',
    description:
      'A low, architectural tablescape arrangement designed in a reusable wheel-thrown matte stoneware bowl, allowing easy conversation across dining tables.',
    ingredientsOrStems:
      'Clooney white ranunculus, pale sage hellebores, fragrant sweet pea, silver dollar eucalyptus.',
    allergensOrCare: 'Includes ceramic vessel. Top up fresh cool water daily for 7–9 day vase life.',
    image: '/src/assets/images/decor_botanical_centerpiece_1797096483870.jpg',
    imageAlt: 'Sculptural matte stoneware bowl arranged with white ranunculus, sage hellebores, and cascading eucalyptus',
    variants: [
      { id: 'standard-bowl', label: 'Standard Bowl (12 in)', price: 118, detail: 'Ideal for 4–6 guest tables' },
      { id: 'dining-grand', label: 'Grand Table Vessel (16 in)', price: 168, detail: 'Statement dining centerpiece' },
    ],
  },
  {
    id: 'linen-hearth-gift-set',
    name: 'Linen Table & Shortbread Gift Box',
    category: 'gifts',
    categoryLabel: 'Gift Boxes',
    leadTime: 'Same-Day',
    tag: 'Curated Set',
    shortNote: 'Hand-dipped beeswax tapers, dried botanical posy, lavender shortbread.',
    description:
      'Presented in a keepsake woven linen box: four hand-dipped raw beeswax taper candles, a ribbon-tied dried meadow posy, and small-batch lavender lemon shortbread biscuits.',
    ingredientsOrStems:
      'Pure local beeswax tapers, preserved bunny tails, lavender and eucalyptus posy, lemon lavender butter shortbread.',
    allergensOrCare: 'Shortbread contains wheat and dairy. Preserved blooms last 12+ months indoors.',
    image: '/src/assets/images/decor_meadow_gift_set_1797096486493.jpg',
    imageAlt: 'Woven linen gift box with beeswax taper candles, dried botanical posy, and lavender shortbread biscuits',
    variants: [
      { id: 'classic-set', label: 'Classic Keepsake Box', price: 88, detail: '4 tapers · posy · 8 biscuits' },
      { id: 'host-edition', label: 'Grand Host Edition', price: 132, detail: '6 tapers · large posy · 16 biscuits' },
    ],
  },
  {
    id: 'atelier-celebration-pairing',
    name: 'Two-Tier Fig Cake & Floral Pairing',
    category: 'gifts',
    categoryLabel: 'Celebration Pairings',
    leadTime: '48h Notice',
    tag: 'Bespoke Duet',
    shortNote: 'Two-tier ivory buttercream fig cake paired with matching tall vessel.',
    description:
      'Designed for intimate milestones and micro-weddings: a two-tier vanilla bean sponge finished with fresh figs and garden roses alongside a matching sculptural floral arrangement.',
    ingredientsOrStems:
      'Madagascar vanilla bean sponge, salted honey Swiss meringue, fresh mission figs, ivory garden roses, eucalyptus.',
    allergensOrCare: 'Contains dairy, eggs, and wheat. Delivered together via chilled studio courier.',
    image: HERO_IMAGE,
    imageAlt: 'Two-tier ivory buttercream cake with fresh figs and garden roses beside a ceramic floral arrangement',
    variants: [
      { id: 'intimate-24', label: 'Intimate (Serves 24 + Vase)', price: 295, detail: '6"+4" cake & medium vessel' },
      { id: 'gathering-40', label: 'Gathering (Serves 40 + Vase)', price: 385, detail: '8"+6" cake & grand vessel' },
    ],
  },
];

export const ATELIER_PILLARS = [
  {
    label: 'Daily Baking Hours',
    value: '07:30 – 17:00',
    note: 'Fresh viennoiserie pulled every morning',
  },
  {
    label: 'Local Studio Courier',
    value: 'Same-Day Dispatch',
    note: 'Complimentary delivery over $120',
  },
  {
    label: 'Botanical Sourcing',
    value: 'Regional Growers',
    note: 'Seasonal stems harvested within 60 miles',
  },
  {
    label: 'Event Commissions',
    value: '10–180 Guests',
    note: 'Coordinated dessert tables and florals',
  },
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We used to coordinate separate vendors for dinner florals and dessert. Aura unified our entire spring gallery dinner with sculptural hellebore bowls and pistachio cakes that arrived calibrated to the same palette—cutting setup coordination in half.',
    author: 'Claire Bennett',
    role: 'Director of Events',
    organization: 'Mercer Contemporary Gallery',
    outcome: 'Unified dessert & tablescape styling for 85 guests',
  },
];
