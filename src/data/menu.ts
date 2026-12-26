import type { ImageKey } from './images';

export type DietaryCode = 'GF' | 'V' | 'VG' | 'DF';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  dietary?: DietaryCode[];
  featured?: boolean;
  pairingNote?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  imageKey: ImageKey;
  imageCaption: string;
  items: MenuItem[];
}

export const DIETARY_LEGEND: Record<DietaryCode, string> = {
  GF: 'Gluten-Free Friendly',
  V: 'Vegetarian',
  VG: 'Plant-Based',
  DF: 'Dairy-Free',
};

/**
 * Exact 10 menu categories.
 * Every category contains 5 convincing fictional demonstration items (50 total).
 * Edit prices, descriptions, or dietary flags right here in one centralized module.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    name: 'Starters',
    subtitle: 'First Bites from the Hearth',
    description:
      'Small plates meant to be passed across warm walnut tables alongside a first pour from the bar.',
    imageKey: 'soup',
    imageCaption: 'Small plates & warm starters',
    items: [
      {
        id: 'st-1',
        name: 'Wood-Oven Cast-Iron Sourdough',
        description:
          'Naturally leavened country loaf baked in cast iron, served with smoked sea-salt whipped butter and roasted garlic honey.',
        price: 12,
        dietary: ['V'],
      },
      {
        id: 'st-2',
        name: 'Charred Marrow & Herb Gremolata',
        description:
          'Split center-cut beef marrow bones roasted over white oak coals with parsley-caper salad, pickled shallots, and grilled toast.',
        price: 19,
        featured: true,
        pairingNote: 'Pairs well with Cabernet Franc',
      },
      {
        id: 'st-3',
        name: 'Blistered Shishito & Corn Fritters',
        description:
          'Sweet-heat charred peppers folded into crisp masa fritters with charred-scallion crema and lime zest.',
        price: 15,
        dietary: ['V', 'GF'],
      },
      {
        id: 'st-4',
        name: 'Smoked Trout Rillettes',
        description:
          'Cold-smoked brook trout whipped with crème fraîche, lemon peel, fresh dill, caper berries, and hearth-toasted rye crisps.',
        price: 17,
      },
      {
        id: 'st-5',
        name: 'Fire-Roasted Maitake Tartine',
        description:
          'Clustered wild mushrooms brushed in rosemary tamari, layered over whipped ricotta, thyme oil, and toasted country bread.',
        price: 16,
        dietary: ['V'],
      },
    ],
  },
  {
    id: 'soups-and-salads',
    name: 'Soups & Salads',
    subtitle: 'Seasonal Harvest & Warm Bowls',
    description:
      'Peak-season greens, blistered orchard produce, and slow-simmered hearth soups balanced with crisp acidity.',
    imageKey: 'salad',
    imageCaption: 'Harvest Greens & Whipped Goat Cheese',
    items: [
      {
        id: 'ss-1',
        name: 'Roasted Heirloom Tomato Bisque',
        description:
          'Slow-charred plum tomatoes simmered with sweet basil, aged sherry, and crème fraîche, served beside toasted sourdough.',
        price: 13,
        dietary: ['V'],
        featured: true,
      },
      {
        id: 'ss-2',
        name: 'Ember Harvest Greens',
        description:
          'Torn artisan greens tossed with blistered cherry tomatoes, whipped goat cheese, toasted pumpkin seeds, and charred-shallot vinaigrette.',
        price: 16,
        dietary: ['V', 'GF'],
        featured: true,
      },
      {
        id: 'ss-3',
        name: 'Wild Mushroom & Black Garlic Velouté',
        description:
          'Earthy forest mushrooms blended smooth with roasted black garlic, dry Madeira, crisp sage leaves, and chive oil.',
        price: 14,
        dietary: ['V', 'GF'],
      },
      {
        id: 'ss-4',
        name: 'Charred Little Gem Caesar',
        description:
          'Briefly kissed on the oak grill and dressed with anchovy-lemon emulsion, cracked black pepper, sourdough crumbs, and aged Parmigiano.',
        price: 15,
      },
      {
        id: 'ss-5',
        name: 'Warm Farro & Roasted Squash Bowl',
        description:
          'Hearth-caramelized delicata squash, nutty farro, crisp apple, arugula, candied pecans, and maple-cider dressing.',
        price: 17,
        dietary: ['VG', 'DF'],
      },
    ],
  },
  {
    id: 'wood-fired-steaks',
    name: 'Wood-Fired Steaks',
    subtitle: 'White Oak & Hickory Hearth',
    description:
      'Pasture-raised prime cuts rested on warmed oak boards, kissed by live flame, and finished with flaky salt and charred rosemary.',
    imageKey: 'steak',
    imageCaption: 'Signature Wood-Fired Ribeye',
    items: [
      {
        id: 'ws-1',
        name: '16 oz Bone-In Hearth Ribeye',
        description:
          'Richly marbled prime ribeye dry-aged 32 days, flame-seared over white oak embers with smoked rosemary butter and Maldon salt.',
        price: 58,
        dietary: ['GF'],
        featured: true,
        pairingNote: 'House signature cut',
      },
      {
        id: 'ws-2',
        name: '8 oz Center-Cut Filet Mignon',
        description:
          'Tender barrel-cut tenderloin grilled over hardwood coals, served with roasted garlic confit and charred green peppercorn jus.',
        price: 54,
        dietary: ['GF'],
      },
      {
        id: 'ws-3',
        name: '14 oz Dry-Aged New York Strip',
        description:
          'Bold, finely textured strip seared for a deep mahogany crust and finished with herb-infused beef tallow and blistered shallots.',
        price: 52,
        dietary: ['GF'],
      },
      {
        id: 'ws-4',
        name: '32 oz Ember Tomahawk for Two',
        description:
          'Dramatic carved bone-in ribeye roasted slowly near the hearth coals, carved tableside with bone marrow butter and trio of salts.',
        price: 118,
        dietary: ['GF'],
        featured: true,
      },
      {
        id: 'ws-5',
        name: '10 oz Prime Flat Iron & Chimichurri',
        description:
          'Sliced medium-rare over charred scallions with bright wood-grilled parsley, oregano, garlic, and red-wine vinegar chimichurri.',
        price: 38,
        dietary: ['GF', 'DF'],
      },
    ],
  },
  {
    id: 'main-courses',
    name: 'Main Courses',
    subtitle: 'Crafted Comforts & Open-Flame Classics',
    description:
      'Hearty composed plates uniting slow braising, cast-iron roasting, and bright seasonal accompaniments.',
    imageKey: 'chef',
    imageCaption: 'Prepared live over open flame',
    items: [
      {
        id: 'mc-1',
        name: 'Hearth-Roasted Half Chicken',
        description:
          'Brined heritage chicken roasted crisp under brick over oak coals, resting on smoked parsnip purée with charred lemon jus.',
        price: 34,
        dietary: ['GF'],
        featured: true,
      },
      {
        id: 'mc-2',
        name: 'Braised Short Rib & Creamy Polenta',
        description:
          'Twelve-hour red-wine braised beef short rib glazed with natural reduction over heirloom stone-ground cheddar polenta.',
        price: 42,
        dietary: ['GF'],
      },
      {
        id: 'mc-3',
        name: 'Heritage Pork Chop & Charred Apple',
        description:
          'Thick-cut double-rib pork chop seared over embers with bourbon-glazed Honeycrisp apples, sweet potato mash, and crisp sage.',
        price: 38,
        dietary: ['GF'],
      },
      {
        id: 'mc-4',
        name: 'Smoked Ricotta Cavatelli',
        description:
          'Hand-rolled pasta tossed with hearth-blistered cherry tomatoes, brown-butter sage, toasted pine nuts, and aged pecorino.',
        price: 29,
        dietary: ['V'],
      },
      {
        id: 'mc-5',
        name: 'Wood-Charred Cauliflower Steak',
        description:
          'Whole spiced cauliflower plank roasted golden over live coals with golden-raisin caponata, toasted almonds, and herb tahini.',
        price: 26,
        dietary: ['VG', 'GF', 'DF'],
      },
    ],
  },
  {
    id: 'burgers-and-sandwiches',
    name: 'Burgers & Sandwiches',
    subtitle: 'Handheld Hearth Favorites',
    description:
      'House-ground blends, toasted brioche, and smoky reductions served with hand-cut rosemary tallow fries or crisp greens.',
    imageKey: 'booth',
    imageCaption: 'Relaxed booth & bar dining',
    items: [
      {
        id: 'bs-1',
        name: 'The Ember & Oak Smash Burger',
        description:
          'Double dry-aged chuck and brisket patties seared crisp with aged white cheddar, charred onion jam, dill pickles, and black-garlic aioli.',
        price: 22,
        featured: true,
      },
      {
        id: 'bs-2',
        name: 'Smoked Brisket French Dip',
        description:
          'Thin-sliced oak-smoked beef brisket layered with melted Gruyère and caramelized shallots on toasted baguette with rich thyme jus.',
        price: 24,
      },
      {
        id: 'bs-3',
        name: 'Wood-Grilled Chicken Club',
        description:
          'Herb-marinated chicken breast, crisp smoked bacon, heirloom tomato, butter lettuce, and tarragon buttermilk mayo on seeded brioche.',
        price: 20,
      },
      {
        id: 'bs-4',
        name: 'Blackened Salmon Brioche Melt',
        description:
          'Flame-seared salmon fillet dressed with charred-lemon slaw, shaved fennel, and pickled red onion on toasted challah bun.',
        price: 23,
      },
      {
        id: 'bs-5',
        name: 'Roasted Portobello & Fontina Melt',
        description:
          'Balsamic-glazed portobello cap grilled smoky with melted fontina, peppery arugula, and roasted red pepper romesco.',
        price: 19,
        dietary: ['V'],
      },
    ],
  },
  {
    id: 'seafood',
    name: 'Seafood',
    subtitle: 'Coastal Catches Kissed by Smoke',
    description:
      'Responsibly sourced fish and shellfish finished gently over hardwood warmth with bright citrus and delicate broths.',
    imageKey: 'salmon',
    imageCaption: 'Hearth-Roasted Atlantic Salmon',
    items: [
      {
        id: 'sf-1',
        name: 'Hearth-Roasted Atlantic Salmon',
        description:
          'Crispy-skinned fillet served over creamy lemon-herb risotto, wood-grilled asparagus spears, blistered tomatoes, and microgreens.',
        price: 39,
        dietary: ['GF'],
        featured: true,
        pairingNote: 'House signature dish',
      },
      {
        id: 'sf-2',
        name: 'Seared Diver Scallops',
        description:
          'Caramelized jumbo sea scallops nestled in silky smoked-corn purée with crisp pancetta lardons and chive blossom oil.',
        price: 44,
        dietary: ['GF'],
      },
      {
        id: 'sf-3',
        name: 'Wood-Fired Whole Branzino',
        description:
          'Mediterranean sea bass stuffed with Meyer lemon, fennel fronds, and crushed garlic, finished tableside with citrus olive oil.',
        price: 46,
        dietary: ['GF', 'DF'],
      },
      {
        id: 'sf-4',
        name: 'Charred Octopus & Chorizo',
        description:
          'Tender Spanish octopus blistered over coals with crispy fingerling potatoes, smoky paprika oil, olives, and saffron aioli.',
        price: 32,
        dietary: ['GF'],
      },
      {
        id: 'sf-5',
        name: 'Oak-Plank Halibut Fillet',
        description:
          'Wild Pacific halibut gently roasted on charred cedar-oak plank with herb-braised white beans, charred leeks, and salsa verde.',
        price: 45,
        dietary: ['GF', 'DF'],
      },
    ],
  },
  {
    id: 'sides',
    name: 'Sides',
    subtitle: 'Shared for the Table',
    description:
      'Generous cast-iron accompaniments shaped by the same wood fire, ideal for pairing across steaks and seafood.',
    imageKey: 'steak',
    imageCaption: 'Crafted to accompany the grill',
    items: [
      {
        id: 'sd-1',
        name: 'Charred Broccolini & Chili Crunch',
        description:
          'Crisp-tender broccolini blistered over high flame with toasted garlic chips, Meyer lemon zest, and shaved Pecorino.',
        price: 12,
        dietary: ['V', 'GF'],
      },
      {
        id: 'sd-2',
        name: 'Smoked Gouda Cast-Iron Mac',
        description:
          'Cavatappi folded into velvety smoked Gouda and sharp cheddar custard, crowned with toasted herb-butter breadcrumbs.',
        price: 14,
        dietary: ['V'],
        featured: true,
      },
      {
        id: 'sd-3',
        name: 'Duck-Fat Fingerling Potatoes',
        description:
          'Smashed crispy golden potatoes tossed with charred rosemary, roasted garlic cloves, and flaky sea salt.',
        price: 13,
        dietary: ['GF', 'DF'],
      },
      {
        id: 'sd-4',
        name: 'Honey-Charred Heirloom Carrots',
        description:
          'Wood-roasted rainbow carrots glazed with wildflower honey, whipped ricotta, toasted pistachios, and fresh mint.',
        price: 12,
        dietary: ['V', 'GF'],
      },
      {
        id: 'sd-5',
        name: 'Wild Forest Mushrooms',
        description:
          'Chanterelle, oyster, and cremini mushrooms pan-roasted in thyme brown butter with a splash of dry sherry.',
        price: 15,
        dietary: ['V', 'GF'],
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    subtitle: 'Sweet Finishes & After-Dinner Indulgences',
    description:
      'Warm comforting classics made in-house daily, balanced with tart berries, dark chocolate, and toasted spice.',
    imageKey: 'cheesecake',
    imageCaption: 'Vanilla Bean Berry Cheesecake',
    items: [
      {
        id: 'ds-1',
        name: 'Berry Compote Cheesecake',
        description:
          'Velvety Madagascar vanilla bean cheesecake on toasted graham crust, draped with ruby berry reduction, fresh berries, and mint.',
        price: 14,
        dietary: ['V'],
        featured: true,
      },
      {
        id: 'ds-2',
        name: 'Campfire Cast-Iron Skillet Cookie',
        description:
          'Warm dark-chocolate chunk cookie baked to order with toasted marshmallow crown and smoked-vanilla gelato.',
        price: 13,
        dietary: ['V'],
      },
      {
        id: 'ds-3',
        name: 'Espresso Mascarpone Tiramisu',
        description:
          'House ladyfingers soaked in dark-roast espresso and aged rum, layered with airy whipped mascarpone and bitter cocoa.',
        price: 13,
        dietary: ['V'],
      },
      {
        id: 'ds-4',
        name: 'Charred Peach & Bourbon Crisp',
        description:
          'Caramelized orchard peaches baked beneath oat-pecan streusel, finished with warm maple-bourbon crème anglaise.',
        price: 12,
        dietary: ['V'],
      },
      {
        id: 'ds-5',
        name: 'Dark Chocolate Smoked Sea-Salt Tart',
        description:
          'Rich 70% single-origin ganache in cocoa shortbread with espresso caramel swirl and flaky Maldon salt.',
        price: 14,
        dietary: ['V'],
      },
    ],
  },
  {
    id: 'signature-cocktails',
    name: 'Signature Cocktails',
    subtitle: 'Smoke, Citrus & Small-Batch Spirits',
    description:
      'Precision-balanced pours crafted behind the walnut bar with charred aromatics, hand-carved ice, and house infusions.',
    imageKey: 'cocktail',
    imageCaption: 'Smoked Oak Old Fashioned',
    items: [
      {
        id: 'sc-1',
        name: 'Smoked Oak Old Fashioned',
        description:
          'Small-batch rye whiskey, demerara syrup, walnut and aromatic bitters, torched white-oak smoke, skewered Luxardo cherry, and orange peel.',
        price: 18,
        featured: true,
        pairingNote: 'Bar signature pour',
      },
      {
        id: 'sc-2',
        name: 'Copper Hearth Negroni',
        description:
          'Botanical dry gin, fire-roasted blood orange vermouth, bitter aperitivo, and a charred rosemary sprig over crystal ice.',
        price: 17,
      },
      {
        id: 'sc-3',
        name: 'Ember & Agave Paloma',
        description:
          'Blanco tequila infused with charred jalapeño, ruby red grapefruit juice, lime, agave nectar, and volcanic sea-salt rim.',
        price: 16,
      },
      {
        id: 'sc-4',
        name: 'Spiced Pear Whiskey Sour',
        description:
          'Bourbon shaken bright with roasted Bartlett pear reduction, fresh lemon, aromatic cardamom bitters, and silky foam.',
        price: 16,
      },
      {
        id: 'sc-5',
        name: 'Orchard Rosemary Spritz (Zero-Proof)',
        description:
          'Non-alcoholic botanical distillate, crisp green-apple shrub, rosemary syrup, fresh lemon, and sparkling mineral water.',
        price: 12,
        dietary: ['VG', 'GF'],
      },
    ],
  },
  {
    id: 'wine-and-beverages',
    name: 'Wine & Beverages',
    subtitle: 'Cellar Pours & Refreshing Classics',
    description:
      'A thoughtful sampling of old-world structure and coastal American varietals alongside craft zero-proof refreshments.',
    imageKey: 'redWine',
    imageCaption: 'Cellar Selection Red Wine',
    items: [
      {
        id: 'wb-1',
        name: 'Oak Knoll Cabernet Sauvignon (Glass)',
        description:
          'Structured Napa Valley red showing black currant, cedar smoke, dark cocoa, and velvety tannins tailored to hearth steaks.',
        price: 22,
        featured: true,
      },
      {
        id: 'wb-2',
        name: 'Willamette Valley Pinot Noir (Glass)',
        description:
          'Silky Oregon red layered with wild raspberry, forest floor, subtle clove, and balanced bright acidity.',
        price: 18,
      },
      {
        id: 'wb-3',
        name: 'Chablis Premier Cru Chardonnay (Glass)',
        description:
          'Mineral-driven Burgundy white with crisp green pear, citrus blossom, lemon curd, and clean saline finish.',
        price: 19,
      },
      {
        id: 'wb-4',
        name: 'Sancerre Sauvignon Blanc (Glass)',
        description:
          'Aromatic Loire Valley pour bursting with white grapefruit, fresh herbs, crushed flint, and vibrant crispness.',
        price: 17,
      },
      {
        id: 'wb-5',
        name: 'Artisan Hearth Espresso & Tea Service',
        description:
          'Single-origin espresso, pressed French coffee, or loose-leaf botanical teas served with raw demerara sugar.',
        price: 7,
        dietary: ['VG', 'GF'],
      },
    ],
  },
];
