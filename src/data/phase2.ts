import type { ImageKey } from './images';

export type GalleryCategory = 'all' | 'dining-room' | 'from-the-fire' | 'food' | 'bar';

export interface GalleryCategoryOption {
  id: GalleryCategory;
  label: string;
}

export interface GalleryPhotoItem {
  id: string;
  imageKey: ImageKey;
  title: string;
  caption: string;
  categoryLabel: string;
  categories: Exclude<GalleryCategory, 'all'>[];
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export const GALLERY_CATEGORIES: GalleryCategoryOption[] = [
  { id: 'all', label: 'All' },
  { id: 'dining-room', label: 'Dining Room' },
  { id: 'from-the-fire', label: 'From the Fire' },
  { id: 'food', label: 'Food' },
  { id: 'bar', label: 'Bar' },
];

/**
 * All 11 individual provided photographs, organized with descriptive captions
 * and accurate category assignments. Neither the mockup nor brand collage is included.
 */
export const GALLERY_ITEMS: GalleryPhotoItem[] = [
  {
    id: 'gal-dining-room',
    imageKey: 'diningRoom',
    title: 'Main Dining Room & Hearth',
    caption:
      'Candlelit walnut tables arranged beneath timber ceiling beams, a glowing circular chandelier, and the stacked stone fireplace with forged oak emblem.',
    categoryLabel: 'Dining Room',
    categories: ['dining-room'],
    featuredSpan: 'wide',
  },
  {
    id: 'gal-exterior',
    imageKey: 'exterior',
    title: 'Dusk Exterior Arrival',
    caption:
      'Architectural stone columns and warm uplighting frame the evening entrance beneath the illuminated EMBER & OAK sign.',
    categoryLabel: 'Dining Room',
    categories: ['dining-room'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-steak',
    imageKey: 'steak',
    title: 'Wood-Fired Ribeye',
    caption:
      'Dry-aged ribeye seared directly over live white oak embers, rested on carved hardwood with flaky sea salt and fresh rosemary.',
    categoryLabel: 'From the Fire',
    categories: ['from-the-fire', 'food'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-chef',
    imageKey: 'chef',
    title: 'Open-Flame Kitchen Pass',
    caption:
      'Live pan-searing over tall amber flames brings deep caramelization and crisp texture to evening dinner plates.',
    categoryLabel: 'From the Fire',
    categories: ['from-the-fire'],
    featuredSpan: 'tall',
  },
  {
    id: 'gal-cocktail',
    imageKey: 'cocktail',
    title: 'Smoked Oak Old Fashioned',
    caption:
      'Small-batch rye poured over clear crystal ice, finished with torched oak smoke, dark cherry, and fresh orange peel.',
    categoryLabel: 'Bar',
    categories: ['bar'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-salmon',
    imageKey: 'salmon',
    title: 'Hearth-Roasted Atlantic Salmon',
    caption:
      'Crisp-skinned fillet served over creamy lemon-herb risotto with charred asparagus spears, blistered tomatoes, and microgreens.',
    categoryLabel: 'Food',
    categories: ['from-the-fire', 'food'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-booth',
    imageKey: 'booth',
    title: 'Wine-Wall Booths',
    caption:
      'Tufted cognac leather seating beneath a backlit timber wine wall, tailored for intimate dinners and small group gatherings.',
    categoryLabel: 'Dining Room',
    categories: ['dining-room'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-red-wine',
    imageKey: 'redWine',
    title: 'Cellar Red Pour',
    caption:
      'A crystal balloon glass filled with structured red wine catching candlelight across dark walnut tables.',
    categoryLabel: 'Bar',
    categories: ['bar'],
    featuredSpan: 'tall',
  },
  {
    id: 'gal-soup',
    imageKey: 'soup',
    title: 'Roasted Heirloom Tomato Bisque',
    caption:
      'Slow-charred tomato soup swirled with crème fraîche and fresh herbs beside hearth-toasted sourdough bread.',
    categoryLabel: 'Food',
    categories: ['food'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-salad',
    imageKey: 'salad',
    title: 'Harvest Greens Salad',
    caption:
      'Torn seasonal greens paired with halved cherry tomatoes, whipped goat cheese, and toasted seeds in matte dark stoneware.',
    categoryLabel: 'Food',
    categories: ['food'],
    featuredSpan: 'standard',
  },
  {
    id: 'gal-cheesecake',
    imageKey: 'cheesecake',
    title: 'Berry Compote Cheesecake',
    caption:
      'Vanilla bean cheesecake finished with ruby berry reduction, fresh raspberries, blueberries, mint, and dusted sugar.',
    categoryLabel: 'Food · Dessert',
    categories: ['food'],
    featuredSpan: 'standard',
  },
];

export interface StoryPillar {
  number: string;
  title: string;
  description: string;
}

export const CULINARY_PHILOSOPHY_PILLARS: StoryPillar[] = [
  {
    number: '01',
    title: 'Patience Over High Heat',
    description:
      'Live fire rewards attention rather than shortcuts. Every hardwood bed is built to radiate even amber heat so steaks develop a mahogany crust while delicate seafood remains silky inside.',
  },
  {
    number: '02',
    title: 'Honest Seasonal Ingredients',
    description:
      'In this fictional dining concept, the kitchen rotates accompaniments around peak harvest vegetables, heirloom grains, coastal catches, and heritage pasture cuts rather than heavy sauces.',
  },
  {
    number: '03',
    title: 'Hospitality Without Pretension',
    description:
      'Candlelight, stone, and copper set a refined tone—yet the table stays warm, welcoming, and unhurried for both weeknight suppers and milestone celebrations.',
  },
];

export interface PrivateDiningOccasion {
  title: string;
  category: string;
  description: string;
  groupNote: string;
}

export const PRIVATE_DINING_OCCASIONS: PrivateDiningOccasion[] = [
  {
    title: 'Milestone Birthdays & Toasts',
    category: 'Celebrations',
    description:
      'Gather close friends around family-style wood-fired cuts, chilled seafood platters, crafted cocktails, and house-made berry cheesecake.',
    groupNote: 'Concept seating: 8–20 guests',
  },
  {
    title: 'Anniversaries & Intimate Dinners',
    category: 'Special Occasions',
    description:
      'Quiet candlelit corners tucked along the backlit wine wall, ideal for unhurried multi-course tastings and paired cellar pours.',
    groupNote: 'Concept seating: 2–12 guests',
  },
  {
    title: 'Corporate Dinners & Client Hosting',
    category: 'Business Gatherings',
    description:
      'Poised, distraction-free atmosphere designed for executive dinners, visiting partners, and seasonal team appreciation evenings.',
    groupNote: 'Concept seating: 10–28 guests',
  },
  {
    title: 'Group Dining & Family Suppers',
    category: 'Shared Table',
    description:
      'Generous platters passed across walnut tables—heirloom starters, hearth salads, carved steaks, cast-iron sides, and warm desserts.',
    groupNote: 'Concept seating: 8–24 guests',
  },
];

export interface EventPackage {
  id: string;
  name: string;
  space: string;
  guestRange: string;
  samplePrice: string;
  description: string;
  includes: string[];
}

export const SAMPLE_EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'pkg-fireside-gathering',
    name: 'Fireside Gathering',
    space: 'Semi-Private Wine-Wall Alcove',
    guestRange: '8–14 Guests (Sample)',
    samplePrice: 'Sample $65 per guest (Demo)',
    description:
      'Three-course shared supper tailored to intimate birthdays, anniversaries, and celebratory toasts beneath the backlit wine wall.',
    includes: [
      'Choice of two shared starters or warm bisque service',
      'Family-style wood-fired entrée selection with two cast-iron sides',
      'Plated Berry Compote Cheesecake finish',
      'Optional demo cocktail or wine pairing guidance',
    ],
  },
  {
    id: 'pkg-hearth-room-celebration',
    name: 'Hearth Room Celebration',
    space: 'Private Hearth Room',
    guestRange: '15–30 Guests (Sample)',
    samplePrice: 'Sample $85 per guest (Demo)',
    description:
      'Four-course seasonal menu centered on carved hardwood steaks, roasted Atlantic salmon, and curated cellar pours.',
    includes: [
      'Welcome cocktail or zero-proof spritz reception (demo concept)',
      'Hearth-grilled starters, Harvest Greens, and Tomato Bisque',
      'Carved bone-in ribeye and Atlantic salmon duet service',
      'Dedicated sample menu card formatting placeholder',
    ],
  },
  {
    id: 'pkg-full-hearth-buyout',
    name: 'Full Hearth Buyout',
    space: 'Full Dining Room & Bar Concept',
    guestRange: '31–60 Guests (Sample)',
    samplePrice: 'Sample $110 per guest (Demo)',
    description:
      'Full-venue evening concept combining passed hearth bites, signature Smoked Oak Old Fashioneds, carved wood-fired entrées, and dessert service.',
    includes: [
      'Curated reception with five passed sample small plates',
      'Multi-course family-style dinner with cellar wine pairing guidance',
      'Seasonal dessert display and espresso service placeholder',
      'Custom dietary accommodation planning (GF / V / VG)',
    ],
  },
];

export const EVENT_TYPES = [
  'Birthday Celebration',
  'Anniversary Dinner',
  'Corporate / Client Dinner',
  'Group Dining / Family Supper',
  'Special Occasion / Milestone',
  'Cocktail Reception Concept',
] as const;
