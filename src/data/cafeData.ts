export type PageId =
  | 'home'
  | 'menu'
  | 'story'
  | 'playground'
  | 'gallery'
  | 'events'
  | 'reservations'
  | 'contact';

export const IMAGES = {
  friendsMoment:
    'https://lh3.googleusercontent.com/aida/ALJJyrDljCWVONoW5Xfav2RWmPzk3JiRQgmtudfIFceN8oW3JY5tvCIQ0SnsO4--a7ReYhao1_qpZbHDQL3zK900pSgsEivGT68grOUd2V8p_B4KBSuxQjgVslnjhQsqbv7Js2Ut2C9fpRPivkYWeu9-_wtnbd0nz-J__S-k3mgHxKQn383-AwnhKgaziiDrJJRAaUf27sVHKSGdMmOh59rhYRm09w7EIS3RQ4sEKx65_xKw4GQI-SOluDjUQfsKdUI',
  drinksOverhead:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTRdhTzBjPKKe0m6S_ilR_JbUt0BAiizt12M5K_BwueZ_emKRtyKLbovUu59tTo-hc9L1O3Hn1fULOQlPyXd9AnXcSJHFDgBdkg9Qwxm3m2aQbSmoBMBCIj1yS94vHB1ecp1KV6wem4mTb6mwoBIGqaXdKTs7E0zHqnAJ_VKJ-nsaBe_9njNGMAkiNwJ1BfBUZhvWiDh40ltl3NaacOSMmN7HZBc010Dwkf7eHDVx_6DZpLGP3hhcDzV_BH3ob',
  interiorEclectic:
    'https://lh3.googleusercontent.com/aida/ALJJyrD8hjNzxAVgBwSlZOCXHQoUCBA31VyD6J2EBFpIFBaa8Dwnz7WDHs2da_Om9EZYtP-iT_wtp_cps8uguiklPMTdQi9-RU1IKr_IEPv3gOdJw9VtJiwcYbK7fGngPYs--_Tz2GhpHqPlN_pHo9iTkLtSzyg5VCmkdHBpFQArHpzrYjXocrhzEW_m5HmPwk5PwqswWEo3OBMMEeV1nhCXfRzKDdwHpd-9ogdeH6bgSnSmKBSy10GFMBXgkMnthFvRAjw',
  pastriesPlate:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2Hx5LVyzbEOQ_CfyAjMnuv971jtUYvc51CRdtNAFkAt30Mdinw2VbYLTsmFZCjAxKV2Kv9fyAC94PdmsSBSn5FyaA98AVkRzPKIl5vvoqmzkUCpb2u4xfAMRWvZSF_kD2k_aEmYfuX8EjfWfNjisDcr-iYMSA-nT9dx2F_Yr7iYkYp-afHgVqVqKjKBwhCsqTbl1SKoKX2BapuuPGaEIZQA168qePDXfJtmyW0EwZ5_Yd4I1bnLjXMozL-Q',
  pestoSandwich:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCax3DRmiX6YmZvGXTAX8YYG8fuZQy-0ct-PDmBh9BJtx2-3T9xbKfM1zBChsoCKVpopS0ZqXLVZwNFZzwJaN4_xYuII9N_YdIt_2FNRW7k-l1dkm4fJIKtBqGnYDVQhzTqklmlEstbl0fvpS4vE21kqyhJyx0tlgATFA31ijNRH0KWPznHWjrMzlGR66h81-6DWeuGHVvejjiDmMt1Gulqk8CC-rjQpnjhR8bM8B6Z2rhVZuweYCebmXpM59kT5wR',
} as const;

export const HERO_BUBBLES = [
  '"Tap me for a coffee bounce!"',
  '"One more coffee? Obviously."',
  '"Good things take time. Like coffee."',
  '"Croissy says hi!"',
];

export const COFFEE_MOODS = [
  {
    id: 'sleepy',
    label: 'mood 01',
    mood: 'Sleepy',
    drink: 'Cappuccino',
    desc: 'A warm, foamy hug for eyes that are only 40% open yet.',
    milo: 'Milo is wrapping you in a cinnamon blanket!',
    bg: 'bg-sticky-yellow',
    border: 'border-tangerine',
  },
  {
    id: 'fancy',
    label: 'mood 02',
    mood: 'Feeling Fancy',
    drink: 'Spanish Latte',
    desc: 'Sweet condensed milk, silky espresso, and zero apologies for being extra.',
    milo: 'Milo put on a tiny bow tie for you!',
    bg: 'bg-sticky-pink',
    border: 'border-bubblegum',
  },
  {
    id: 'main-character',
    label: 'mood 03',
    mood: 'Main Character Energy',
    drink: 'Strawberry Matcha',
    desc: 'Bright pink strawberry puree meets ceremonial green matcha. Pure cinema.',
    milo: 'Milo is playing your theme song!',
    bg: 'bg-sticky-green',
    border: 'border-pistachio',
  },
  {
    id: 'focus',
    label: 'mood 04',
    mood: 'Need to Focus',
    drink: 'Espresso',
    desc: 'Bold, crisp, and ready to finish that three-week-old to-do list in 20 minutes.',
    milo: 'Milo salutes your productivity!',
    bg: 'bg-sticky-lavender',
    border: 'border-lavender',
  },
];

export const MILO_QUOTES = [
  'Milo: "Stay for another chapter!"',
  'Milo: "I run on espresso and good playlists."',
  'Milo: "Have you spotted all 3 hidden √4 stickers?"',
];

export const CROISSY_QUOTES = [
  'Croissy: "Flaky on the outside, warm on the inside."',
  'Croissy: "Never trust a morning without pastry."',
  'Croissy: "Milo thinks he is the boss. Cute."',
];

export const SECRETS = [
  'Fun fact: √4 = 2 — one cup for you, one for your favourite person.',
  'Secret menu tip: Ask for extra strawberry drizzle on your Iced Matcha!',
  'Behind the scenes: Croissy was sketched on a napkin during a rainy afternoon.',
];

export const MILO_NOTES = [
  '“You deserve a coffee break.”',
  '“One more coffee? Obviously.”',
  '“Good things take time. Like coffee.”',
  '“Stay for another chapter.”',
];

export type MenuCategory =
  | 'all'
  | 'coffee'
  | 'non-coffee'
  | 'matcha'
  | 'breakfast'
  | 'savouries'
  | 'bakery';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  title: string;
  price: string;
  ingredients: string;
  blurb: string;
  fullDesc: string;
  reaction: string;
  cardBg: string;
  badge?: string;
  image?: string;
  imageAlt?: string;
  hasTape?: boolean;
}

export const MENU_TABS: { id: MenuCategory; label: string; hoverClass: string }[] = [
  { id: 'all', label: 'All Picks', hoverClass: 'hover:bg-sticky-yellow' },
  { id: 'coffee', label: 'Coffee', hoverClass: 'hover:bg-pistachio' },
  { id: 'non-coffee', label: 'Non-Coffee', hoverClass: 'hover:bg-pistachio' },
  { id: 'matcha', label: 'Matcha & Specials', hoverClass: 'hover:bg-pistachio' },
  { id: 'breakfast', label: 'Breakfast', hoverClass: 'hover:bg-sticky-yellow' },
  { id: 'savouries', label: 'Sandwiches & Savouries', hoverClass: 'hover:bg-tangerine' },
  { id: 'bakery', label: 'Desserts & Bakery', hoverClass: 'hover:bg-lavender' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cappuccino',
    category: 'coffee',
    title: 'Cappuccino',
    price: '$4.50',
    ingredients: 'espresso + steamed milk + foam',
    blurb: 'Velvety morning comfort with roasted hazelnut notes.',
    fullDesc: 'Double espresso, steamed milk, and a cloud of velvety microfoam dusted with cocoa.',
    reaction: 'Milo says: A classic hug in a mug!',
    cardBg: 'bg-surface-container-lowest',
    image: IMAGES.drinksOverhead,
    imageAlt: 'Hot cappuccino with velvety microfoam latte art served at ROOT4 café',
    hasTape: true,
  },
  {
    id: 'spanish-latte',
    category: 'coffee',
    title: 'Spanish Latte',
    price: '$5.25',
    ingredients: 'espresso + condensed milk + ice',
    blurb: 'Sweet, silky, and a little bit dramatic.',
    fullDesc: 'Rich espresso poured over chilled milk and sweet condensed milk.',
    reaction: 'Milo put on his fancy bow tie for this one!',
    cardBg: 'bg-sticky-pink',
    badge: 'House Favourite',
  },
  {
    id: 'iced-americano',
    category: 'coffee',
    title: 'Iced Americano',
    price: '$4.00',
    ingredients: 'double espresso + cold water + ice',
    blurb: 'Bright citrus finish with deep cocoa body.',
    fullDesc: 'Crisp double-shot espresso over crystal ice and cold filtered water.',
    reaction: 'Milo says: Pure focus fuel!',
    cardBg: 'bg-sticky-yellow',
    badge: 'Zero Nonsense',
  },
  {
    id: 'strawberry-matcha',
    category: 'matcha',
    title: 'Strawberry Matcha',
    price: '$5.75',
    ingredients: 'fresh strawberries + oat milk + matcha',
    blurb: 'Our most photographed drink for a reason.',
    fullDesc: 'House-made strawberry compote layered with oat milk and ceremonial Uji matcha.',
    reaction: 'Milo says: Main character energy in a glass!',
    cardBg: 'bg-sticky-green',
    image: IMAGES.drinksOverhead,
    imageAlt: 'Layered iced strawberry matcha drink made with oat milk and berry compote',
  },
  {
    id: 'spiced-chai-cloud',
    category: 'non-coffee',
    title: 'Spiced Chai Cloud',
    price: '$4.75',
    ingredients: 'cardamom + cinnamon + vanilla foam',
    blurb: 'Warm spice blend with a pillowy cloud top.',
    fullDesc: 'Whole cardamom, cinnamon, and ginger steeped with steamed milk and vanilla foam.',
    reaction: 'Milo says: Cozy rainy-day vibes!',
    cardBg: 'bg-sticky-lavender',
    badge: 'Caffeine-Optional',
  },
  {
    id: 'pesto-grilled-sandwich',
    category: 'savouries',
    title: 'Pesto Grilled Sandwich',
    price: '$8.50',
    ingredients: 'basil pesto + mozzarella + sourdough',
    blurb: 'Crispy edges, melty middle, zero crumbs left.',
    fullDesc: 'Sourdough toasted golden with basil pesto, fresh mozzarella, and slow-roasted tomatoes.',
    reaction: 'Croissy approves this savoury crunch!',
    cardBg: 'bg-surface-container-lowest',
    image: IMAGES.pestoSandwich,
    imageAlt: 'Grilled sourdough pesto sandwich with melted mozzarella and roasted tomatoes',
  },
  {
    id: 'whipped-ricotta-toast',
    category: 'breakfast',
    title: 'Whipped Ricotta Toast',
    price: '$7.50',
    ingredients: 'brioche + honey + toasted pistachio',
    blurb: 'Sweet, salty, and bright with fresh lemon zest.',
    fullDesc: 'Thick-cut brioche with lemon-whipped ricotta, wildflower honey, and pistachios.',
    reaction: 'Croissy says: Sunny side of the morning!',
    cardBg: 'bg-sticky-yellow',
    badge: 'Morning Plate',
  },
  {
    id: 'chocolate-croissant',
    category: 'bakery',
    title: 'Chocolate Croissant',
    price: '$4.25',
    ingredients: 'cultured butter + dark chocolate',
    blurb: 'Baked fresh at 7:30 AM every single morning.',
    fullDesc: '27-layer laminated butter pastry filled with two dark chocolate batons.',
    reaction: 'Croissy says: Flaky, buttery, iconic!',
    cardBg: 'bg-surface-container-lowest',
    image: IMAGES.pastriesPlate,
    imageAlt: 'Freshly baked flaky chocolate croissant alongside blueberry cheesecake',
  },
  {
    id: 'blueberry-cheesecake',
    category: 'bakery',
    title: 'Blueberry Cheesecake',
    price: '$6.00',
    ingredients: 'vanilla bean + wild blueberries',
    blurb: 'Velvety, tangy, and pairs effortlessly with espresso.',
    fullDesc: 'Creamy vanilla bean cheesecake topped with tart wild blueberry compote.',
    reaction: 'Croissy says: Save room for this slice!',
    cardBg: 'bg-sticky-lavender',
    badge: 'Dessert Star',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'interior',
    src: IMAGES.interiorEclectic,
    alt: 'Sunlit interior of ROOT4 café with colourful chairs, terrazzo tables, and warm morning light',
    caption: 'sunlit terrazzo mornings',
    lightboxCaption: 'Morning sunlight hitting our colourful corner',
    colSpan: 'md:col-span-5',
    heightClass: 'h-72',
    bgClass: 'bg-surface-container-lowest',
    tape: 'pink' as const,
  },
  {
    id: 'drinks',
    src: IMAGES.drinksOverhead,
    alt: 'Overhead view of iced strawberry matcha and cappuccino latte art at ROOT4 coffee shop',
    caption: 'matcha + latte art club',
    lightboxCaption: 'Strawberry Matcha & Cappuccino cheers',
    colSpan: 'md:col-span-4',
    heightClass: 'h-56',
    bgClass: 'bg-surface-container-lowest',
    tape: 'green' as const,
  },
  {
    id: 'friends',
    src: IMAGES.friendsMoment,
    alt: 'Friends clinking iced specialty coffee glasses together on a sunny patio',
    caption: 'cheers, besties!',
    lightboxCaption: 'Afternoon iced coffee cheers on the patio',
    colSpan: 'md:col-span-3',
    heightClass: 'h-56',
    bgClass: 'bg-sticky-yellow',
    tape: null,
  },
  {
    id: 'pastries',
    src: IMAGES.pastriesPlate,
    alt: 'Freshly baked flaky chocolate croissant and blueberry cheesecake slice from ROOT4 bakery',
    caption: "croissy's golden hour",
    lightboxCaption: 'Freshly baked Chocolate Croissant & Blueberry Cheesecake',
    colSpan: 'md:col-span-6',
    heightClass: 'h-64',
    bgClass: 'bg-surface-container-lowest',
    tape: 'green' as const,
  },
  {
    id: 'sandwich',
    src: IMAGES.pestoSandwich,
    alt: 'Toasted sourdough pesto grilled sandwich with melted mozzarella and roasted tomatoes',
    caption: 'lunch break perfection',
    lightboxCaption: 'Warm Pesto Grilled Sandwich straight from the press',
    colSpan: 'md:col-span-6',
    heightClass: 'h-64',
    bgClass: 'bg-surface-container-lowest',
    tape: 'pink' as const,
  },
];

export const EVENTS_DATA = [
  {
    id: 'pink-berry-matcha',
    tag: 'Seasonal Special',
    title: 'Pink Berry Matcha Week',
    meta: 'All week • Free strawberry drizzle',
    desc: 'Celebrate sunny afternoons with our layered Uji matcha and fresh berry compote.',
    defaultCta: "I'm Going!",
    bgClass: 'bg-sticky-pink',
  },
  {
    id: 'coffee-cupping',
    tag: 'Workshop',
    title: 'Coffee Tasting & Cupping',
    meta: 'Saturdays 11:00 AM • 12 spots',
    desc: 'Taste three single-origin roasts side by side with our head barista.',
    defaultCta: 'Save a Seat',
    bgClass: 'bg-sticky-yellow',
  },
  {
    id: 'acoustic-croissants',
    tag: 'Live Music',
    title: 'Acoustic & Croissants',
    meta: 'Fridays 6:30 PM • Open mic',
    desc: 'Unplugged indie sets, warm fairy lights, and late-evening Spanish Lattes.',
    defaultCta: 'Count Me In',
    bgClass: 'bg-sticky-lavender',
  },
];

export const QUIZ_OPTIONS = [
  {
    id: 'A' as const,
    label: 'Ordering something pink & iced',
    bgClass: 'bg-sticky-pink',
    resultTitle: 'The Main Character Matcha',
    resultDesc: 'You bring playlists, aesthetic energy, and zero boring mornings.',
  },
  {
    id: 'B' as const,
    label: 'Straight to double espresso',
    bgClass: 'bg-sticky-green',
    resultTitle: 'The Double-Shot Dynamo',
    resultDesc: 'You answer emails before 9 AM and still have time for a pastry.',
  },
  {
    id: 'C' as const,
    label: 'Hunting for the flakiest croissant',
    bgClass: 'bg-sticky-yellow',
    resultTitle: 'The Croissy Connoisseur',
    resultDesc: 'Life is short; always order the flaky chocolate croissant first.',
  },
  {
    id: 'D' as const,
    label: 'Sketching in a notebook',
    bgClass: 'bg-sticky-lavender',
    resultTitle: 'The Scrapbook Dreamer',
    resultDesc: 'You turn every quiet café corner into your personal art studio.',
  },
];

export const WHEEL_PROMPTS = [
  'Try something new!',
  'Have a dessert day!',
  'Take a little break!',
  'Discover a new favourite!',
  'Make today a coffee day!',
];
