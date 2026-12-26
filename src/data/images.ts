export type ImageKey =
  | 'exterior'
  | 'diningRoom'
  | 'steak'
  | 'chef'
  | 'cocktail'
  | 'salmon'
  | 'cheesecake'
  | 'redWine'
  | 'soup'
  | 'booth'
  | 'salad';

export interface ManagedImage {
  key: ImageKey;
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  objectPosition?: string;
  cropPreset?: 'soup' | 'salad';
  aspectClass: string;
}

/**
 * Centralized manifest of the 11 individual provided photographs.
 * Note: Neither the approved homepage mockup nor the brand board collage
 * are included here so they are never rendered as website photographs.
 */
export const IMAGES: Record<ImageKey, ManagedImage> = {
  diningRoom: {
    key: 'diningRoom',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003689_10_s1gc_30da3434.png`,
    alt: 'Warm candlelit dining room at EMBER & OAK featuring a stone fireplace, forged oak tree emblem, timber ceiling beams, and glowing circular chandelier.',
    width: 628,
    height: 325,
    label: 'Main Dining Room & Hearth',
    objectPosition: 'center 52%',
    aspectClass: 'aspect-[628/325]',
  },
  exterior: {
    key: 'exterior',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003688_9_5jsl_97d45d48.png`,
    alt: 'EMBER & OAK restaurant exterior illuminated at dusk with stacked stone pillars, warm architectural lighting, and illuminated oak tree signage.',
    width: 515,
    height: 325,
    label: 'Evening Exterior',
    objectPosition: 'center center',
    aspectClass: 'aspect-[515/325]',
  },
  steak: {
    key: 'steak',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003690_11_weu2_0a0643a4.png`,
    alt: 'Thick wood-fired ribeye steak seared over open flames, topped with flaky sea salt and fresh rosemary on a carved wooden board.',
    width: 344,
    height: 325,
    label: 'Wood-Fired Ribeye',
    objectPosition: 'center center',
    aspectClass: 'aspect-[344/325]',
  },
  chef: {
    key: 'chef',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003691_12_88s8_29316854.png`,
    alt: 'Chef in a dark apron searing a dish in a steel pan over tall amber flames inside the open hearth kitchen.',
    width: 278,
    height: 290,
    label: 'Chef at the Open Flame',
    objectPosition: 'center 25%',
    aspectClass: 'aspect-[278/290]',
  },
  cocktail: {
    key: 'cocktail',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003692_13_vz79_c523c6d6.png`,
    alt: 'Amber signature Old Fashioned cocktail served over a clear crystal ice cube with a skewered dark cherry and fresh orange peel twist.',
    width: 289,
    height: 290,
    label: 'Smoked Oak Old Fashioned',
    objectPosition: 'center center',
    aspectClass: 'aspect-[289/290]',
  },
  salmon: {
    key: 'salmon',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003693_14_c5p7_03bcc79f.png`,
    alt: 'Charred Atlantic salmon fillet resting over creamy lemon-herb risotto, roasted asparagus spears, blistered tomatoes, and fresh microgreens.',
    width: 338,
    height: 290,
    label: 'Hearth-Roasted Salmon',
    objectPosition: 'center center',
    aspectClass: 'aspect-[338/290]',
  },
  cheesecake: {
    key: 'cheesecake',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003694_15_wvc6_432e2cef.png`,
    alt: 'Classic vanilla bean cheesecake slice draped with ruby berry compote, fresh raspberries, blueberries, mint, and dusted sugar on dark stoneware.',
    width: 342,
    height: 240,
    label: 'Berry Compote Cheesecake',
    objectPosition: 'center center',
    aspectClass: 'aspect-[342/240]',
  },
  redWine: {
    key: 'redWine',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003695_16_n3aa_d0172e3f.png`,
    alt: 'Crystal balloon glass filled with deep ruby red wine glowing in warm amber candlelight across a dark wooden table.',
    width: 193,
    height: 240,
    label: 'Cellar Red Pour',
    objectPosition: 'center center',
    aspectClass: 'aspect-[193/240]',
  },
  soup: {
    key: 'soup',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003696_17_3t1c_a1e027a8.png`,
    alt: 'Velvety roasted heirloom tomato bisque swirled with crème fraîche and fresh herbs in matte dark stoneware beside charred sourdough bread.',
    width: 312,
    height: 240,
    label: 'Roasted Tomato Bisque',
    cropPreset: 'soup',
    aspectClass: 'aspect-[16/9]',
  },
  booth: {
    key: 'booth',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003697_20_k75l_97a514ed.png`,
    alt: 'Tufted cognac leather booth beneath a backlit timber wine wall, set with a warm glowing pillar candle on a dark walnut table.',
    width: 327,
    height: 240,
    label: 'Wine-Wall Booth',
    objectPosition: 'center center',
    aspectClass: 'aspect-[327/240]',
  },
  salad: {
    key: 'salad',
    src: `${import.meta.env.BASE_URL}assets/aistudio/1000003698_21_1ceb_25cd3c74.png`,
    alt: 'Garden harvest salad with charred greens, halved cherry tomatoes, whipped goat cheese, and toasted seeds served in a matte black bowl.',
    width: 303,
    height: 240,
    label: 'Harvest Greens Salad',
    cropPreset: 'salad',
    aspectClass: 'aspect-[16/10]',
  },
};
