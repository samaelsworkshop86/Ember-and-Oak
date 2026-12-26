export interface NavItem {
  label: string;
  path: string;
}

export interface HoursEntry {
  days: string;
  hours: string;
  service: string;
}

export const RESTAURANT_CONFIG = {
  brandName: 'EMBER & OAK',
  descriptor: 'KITCHEN | BAR | SOCIAL',
  tagline: 'Where Fire Meets Flavor.',
  shortDescription:
    'A fictional contemporary American dining concept centered on open-flame cooking, seasonal regional sourcing, crafted cocktails, and warm hospitality.',
  phaseNotice: 'Demonstration Build — Fictional Concept Only',
  copyrightYear: 2026,
  demoDisclaimer:
    'EMBER & OAK is a fictional demonstration restaurant. All addresses, phone numbers, hours, prices, and menu descriptions are sample content only. No real bookings, orders, payments, or email subscriptions are processed.',
  location: {
    label: 'Demonstration Location Placeholder',
    street: '420 Example Hearth Avenue',
    cityStateZip: 'Sample District, XX 00000',
    phone: '(555) 010-0199',
    email: 'hello@emberandoak.example',
    parkingNote: 'Demo Note: Complimentary courtyard valet and street parking placeholder.',
  },
  hours: [
    { days: 'Tuesday – Thursday', hours: '5:00 PM – 10:00 PM', service: 'Dinner & Bar' },
    { days: 'Friday – Saturday', hours: '4:30 PM – 11:00 PM', service: 'Dinner, Hearth & Late Bar' },
    { days: 'Sunday', hours: '4:00 PM – 9:00 PM', service: 'Family Supper & Bar' },
    { days: 'Monday', hours: 'Closed', service: 'Cellar Rest & Prep' },
  ] as HoursEntry[],
  socialLinks: [
    { id: 'instagram', label: 'Instagram (Demo)', href: '#demo-social-instagram' },
    { id: 'facebook', label: 'Facebook (Demo)', href: '#demo-social-facebook' },
    { id: 'x', label: 'Journal & Updates (Demo)', href: '#demo-social-journal' },
  ],
};

export const PRIMARY_NAV_LINKS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Menu', path: '/menu' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Private Dining', path: '/private-dining' },
  { label: 'Contact', path: '/contact' },
];

export const ROUTES = {
  home: '/',
  ourStory: '/our-story',
  menu: '/menu',
  gallery: '/gallery',
  privateDining: '/private-dining',
  reservations: '/reservations',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;
