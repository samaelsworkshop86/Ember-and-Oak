export const DINING_PREFERENCES = [
  { id: 'dining-room', label: 'Dining Room', note: 'Main hearth & chandelier room' },
  { id: 'bar', label: 'Bar', note: 'High-top & walnut bar seating' },
  { id: 'patio', label: 'Patio', note: 'Seasonal courtyard concept' },
  { id: 'private-dining', label: 'Private Dining', note: 'Wine-wall alcove & group table' },
] as const;

export const RESERVATION_TIME_SLOTS = [
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
] as const;

export const CONTACT_TOPICS = [
  'General Question (Demo)',
  'Menu & Dietary Inquiry (Demo)',
  'Private Dining & Events (Demo)',
  'Reservations Help (Demo)',
  'Media & Portfolio Feedback (Demo)',
] as const;

export const SAMPLE_SERVICE_HOURS = [
  {
    days: 'Monday',
    lunch: 'Closed',
    dinner: 'Closed',
    bar: 'Closed (Prep & Cellar Rest)',
  },
  {
    days: 'Tuesday – Thursday',
    lunch: '11:30 AM – 2:30 PM (Sample)',
    dinner: '5:00 PM – 10:00 PM',
    bar: '4:00 PM – 10:30 PM',
  },
  {
    days: 'Friday – Saturday',
    lunch: '11:30 AM – 3:00 PM (Sample)',
    dinner: '4:30 PM – 11:00 PM',
    bar: '4:00 PM – 12:00 AM',
  },
  {
    days: 'Sunday',
    lunch: '12:00 PM – 3:00 PM (Sample)',
    dinner: '4:00 PM – 9:00 PM',
    bar: '3:30 PM – 9:30 PM',
  },
] as const;

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_LAST_UPDATED = 'December 26, 2026 (Demonstration Build)';

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    title: '1. Fictional Demonstration Website',
    paragraphs: [
      'EMBER & OAK — Kitchen | Bar | Social is a fictional restaurant concept created solely as a portfolio and design demonstration. It is not an operating restaurant, legal business entity, or commercial reservation service.',
      'This Privacy Policy describes how this demonstration site handles information strictly inside your browser session so visitors have clear transparency while reviewing the site.',
    ],
  },
  {
    id: 'information-not-collected',
    title: '2. Information We Do Not Collect or Store',
    paragraphs: [
      'No personal information is transmitted to external servers, databases, email providers, payment processors, or third-party booking platforms when you interact with this website.',
    ],
    bullets: [
      'The Reservations form validates locally and shows a preview confirmation only—no table is booked and no contact details leave your browser.',
      'The Private Dining inquiry form validates locally and displays a sample summary—no event request is emailed or recorded.',
      'The Contact inquiry form validates locally and displays a demonstration receipt—no message is sent externally.',
      'The Footer newsletter signup validates email format locally—no real mailing list subscription is created.',
    ],
  },
  {
    id: 'cookies-and-analytics',
    title: '3. Cookies, Tracking & Analytics',
    paragraphs: [
      'This demonstration build does not implement advertising cookies, cross-site tracking pixels, third-party analytics scripts, or user accounts. Navigation, category filtering, gallery lightbox viewing, and form validation run entirely in client-side memory and clear when you reload or leave the page.',
      'Web fonts (Playfair Display and DM Sans) are requested from Google Fonts using standard browser stylesheet links to render typography accurately.',
    ],
  },
  {
    id: 'placeholder-details',
    title: '4. Placeholder Contact Information',
    paragraphs: [
      'Any street address, phone number, email address, or social media link shown anywhere on this site (such as 420 Example Hearth Avenue, (555) 010-0199, or hello@emberandoak.example) is a fictional placeholder and does not belong to an operating restaurant or live inbox.',
    ],
  },
  {
    id: 'external-services',
    title: '5. Future Changes & Third-Party Hosting',
    paragraphs: [
      'If this concept site were ever adapted for a real operating business in the future, this Privacy Policy would need to be replaced with formal legal terms reviewed by qualified counsel reflecting actual booking systems, payment providers, analytics tools, and applicable regional privacy laws.',
      'Note that the hosting environment rendering this preview may process standard technical network logs (such as IP address or browser agent) independently of this website code.',
    ],
  },
];

export const TERMS_LAST_UPDATED = 'December 26, 2026 (Demonstration Build)';

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    title: '1. Purpose & Acceptance',
    paragraphs: [
      'By browsing this EMBER & OAK — Kitchen | Bar | Social website, you acknowledge that it is a fictional demonstration project showcasing hospitality website design, interactive navigation, and sample content. Nothing on this site constitutes an offer to sell food, beverages, gift cards, private events, or dining reservations.',
    ],
  },
  {
    id: 'sample-content',
    title: '2. Sample Menus, Pricing & Information',
    paragraphs: [
      'All menu categories, dish descriptions, dietary indicators, wine pairings, prices, event packages, group capacities, opening hours, chef profile descriptions, street addresses, phone numbers, and email addresses are fictional sample content provided strictly for visual and functional demonstration.',
    ],
    bullets: [
      'Dietary tags (GF, V, VG, DF) are illustrative examples only and do not represent certified kitchen allergen guidance.',
      'Event pricing guidance (e.g., per-guest ranges) is illustrative only and creates no quote, contract, or availability guarantee.',
      'The map graphic on the Contact & Location page is a stylized placeholder illustration, not a real geographic location.',
    ],
  },
  {
    id: 'no-real-services',
    title: '3. No Real Reservations, Orders, or Payments',
    paragraphs: [
      'This website does not process real table reservations, private event bookings, food orders, newsletter subscriptions, gift card sales, or financial payments. Interactive forms exist solely to demonstrate client-side validation and confirmation screens.',
    ],
  },
  {
    id: 'content-and-imagery',
    title: '4. Brand Assets & Demonstration Use',
    paragraphs: [
      'The EMBER & OAK wordmark, copper oak-tree emblem, layout structure, copy, and provided photography are presented strictly for this project review and portfolio demonstration. Reuse, redistribution, or commercial representation as an actual operating restaurant is not authorized.',
    ],
  },
  {
    id: 'acceptable-use',
    title: '5. Acceptable Use',
    paragraphs: [
      'Visitors agree to browse and interact with this demonstration site lawfully and respectfully—without attempting to disrupt hosting infrastructure, submit harmful payloads into interactive fields, or represent placeholder data as factual business information.',
    ],
  },
  {
    id: 'disclaimer',
    title: '6. Disclaimer & Limitation',
    paragraphs: [
      'This demonstration website is provided "as is" without warranties of any kind, express or implied, including accuracy, completeness, availability, or fitness for a particular commercial purpose. Because EMBER & OAK is not an operating entity, no real-world obligations, bookings, or liabilities arise from interacting with its sample pages.',
    ],
  },
];
