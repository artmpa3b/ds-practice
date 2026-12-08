import type { PaymentOption } from '../src/components/molecules/PaymentOptions';
import type { CartReviewAdjustment, CartReviewItem } from '../src/components/organisms/CartReview';
import type { CategoryNavItem } from '../src/components/organisms/CategoryNav';
import type { FooterProps } from '../src/components/organisms/Footer';
import type { HeaderProps } from '../src/components/organisms/Header';

/** A plain picture drawn for the stories, so the repository holds no product art. */
export const cover = (from: string, to: string, text: string, width = 150, height = 200) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
      <rect width="${width}" height="${height}" rx="8" fill="url(#g)"/>
      <text x="${width / 2}" y="${height / 2 + 7}" fill="#fff" font-family="sans-serif" font-size="20" font-weight="700" text-anchor="middle">${text}</text>
    </svg>`,
  )}`;

/** The catalog sections of the store, for the header and the category bar. */
export const categories: CategoryNavItem[] = [
  { id: 'games', label: 'Games', href: '#games', icon: 'gamepad' },
  { id: 'software', label: 'Software', href: '#software', icon: 'disc' },
  { id: 'gifts', label: 'Gifts', href: '#gifts', icon: 'gift' },
  { id: 'movies', label: 'Movies', href: '#movies', icon: 'movie' },
  { id: 'music', label: 'Music', href: '#music', icon: 'music' },
  { id: 'books', label: 'Books', href: '#books', icon: 'book' },
  { id: 'preorders', label: 'Preorders', href: '#preorders', highlight: true },
  { id: 'promotions', label: 'Promotions', href: '#promotions', highlight: true },
];

const palette = [
  ['#3b5b7a', '#14202c'],
  ['#7a3b52', '#2c1420'],
  ['#5b7a3b', '#202c14'],
  ['#7a6a3b', '#2c2614'],
  ['#4b3b7a', '#1a142c'],
  ['#3b7a72', '#142c29'],
];

const titles: [string, string][] = [
  ['Aurora Drift', 'game'],
  ['Brass Comet', 'game'],
  ['Cinder Road', 'movie'],
  ['Deep Harbor', 'game'],
  ['Echo Valley', 'software'],
  ['Frost Line', 'game'],
  ['Glass Harbor', 'game'],
  ['Hollow Peak', 'movie'],
  ['Iron Valley', 'game'],
  ['Juniper Code', 'software'],
  ['Kite Runner Club', 'movie'],
  ['Lumen', 'game'],
  ['Moss & Stone', 'movie'],
  ['Northern Lights', 'game'],
  ['Orbit Studio', 'software'],
  ['Paper Moon', 'movie'],
  ['Quiet Orbit', 'game'],
  ['Red Quarry', 'game'],
  ['Summit', 'game'],
  ['Tide Tables', 'software'],
  ['Umbra', 'game'],
  ['Velvet Static', 'movie'],
  ['Wild Signal', 'game'],
  ['1984 Remastered', 'game'],
];

const typeMeta: Record<string, string> = {
  game: 'Action game on two DVDs',
  software: 'Software for Windows and macOS',
  movie: 'Movie on Blu-ray',
};

/** Products for the catalog page story. */
export const catalogProducts = titles.map(([title, type], i) => {
  const [from, to] = palette[i % palette.length];
  const word = title.split(' ')[0].toUpperCase();

  return {
    id: `p${i}`,
    type,
    title: i % 5 === 0 ? `${title}: Complete Edition` : title,
    href: `#product-${i}`,
    image: cover(from, to, word.length > 7 ? word.slice(0, 7) : word),
    meta: typeMeta[type],
    categoryIcon: type === 'game' ? ('gamepad' as const) : type === 'movie' ? ('movie' as const) : ('disc' as const),
    categoryLabel: type === 'game' ? 'Games' : type === 'movie' ? 'Movies' : 'Software',
    rating: ((i * 7) % 5) + 1,
    note: i % 7 === 3 ? 'Preorder! Release in 25 days' : undefined,
    options:
      type === 'game' && i % 3 !== 2
        ? [
            { value: 'ps', label: 'For PlayStation' },
            { value: 'pc', label: 'For PC' },
          ]
        : undefined,
    price: 495 + ((i * 13) % 9) * 250,
    oldPrice: i % 4 === 0 ? 495 + ((i * 13) % 9) * 250 + 1500 : undefined,
    attached:
      i === 1
        ? [
            {
              variant: 'gift' as const,
              items: [{ title: 'Pilot S300', href: '#joystick', image: cover('#6b6b6b', '#2a2a2a', 'S300', 120, 120), meta: 'Joystick as a gift', rating: 3 }],
            },
          ]
        : undefined,
  };
});

/** The store header and footer, shared by the page stories. */
export const storeHeader: HeaderProps = {
  links: [
    { label: 'Our shops', href: '#shops' },
    { label: 'About', href: '#about' },
    { label: 'News', href: '#news' },
    { label: 'Help', href: '#help' },
  ],
  city: { name: 'Riverside', onChange: () => {} },
  phone: '8 (800) 555-01-23',
  cart: { count: 3, href: '#cart' },
  user: { name: 'Alex Morgan', onLogOut: () => {} },
};

export const storeFooter: FooterProps = {
  copyright: '© 2012–2026 eStore',
  legal: 'All rights reserved.',
  phone: '8 (800) 555-01-23',
  socials: [
    { label: 'Facebook', href: '#facebook', icon: 'facebook' },
    { label: 'X', href: '#x', icon: 'x' },
    { label: 'Telegram', href: '#telegram', icon: 'telegram' },
  ],
};

/** The order in the checkout stories. */
export const orderItems: CartReviewItem[] = [
  {
    id: 'cinder',
    image: cover('#7a3b52', '#2c1420', 'CR', 64, 64),
    meta: 'PS5 game by Northwind',
    title: 'Cinder Road: Complete Edition',
    quantity: 1,
    price: 2599,
    bonus: '250 × 2 = 500 bonus points',
    bundled: [
      {
        id: 'vault',
        image: cover('#3b7a72', '#142c29', 'VP', 64, 64),
        meta: 'Download by Keystone Labs',
        title: 'Vault Password Manager',
      },
    ],
  },
  {
    id: 'brass',
    image: cover('#7a6a3b', '#2c2614', 'BC', 64, 64),
    meta: 'Action game on two discs by Northwind',
    title: 'Brass Comet: Premiere Edition',
    quantity: 1,
    price: 1299,
    bonus: '250 × 2 = 500 bonus points',
  },
  {
    id: 'echo',
    image: cover('#3b5b7a', '#14202c', 'EV', 64, 64),
    meta: 'Science fiction on two Blu-ray discs',
    title: 'Echo Valley 3D',
    quantity: 2,
    price: 798,
    bonus: '125 × 2 = 250 bonus points',
  },
];

export const orderAdjustments: CartReviewAdjustment[] = [
  { id: 'bonus', icon: 'star', label: 'Paid with the bonus card', amount: -800 },
  { id: 'coupon', icon: 'percent', label: 'Discount coupon', amount: -500 },
  { id: 'delivery', icon: 'truck', label: 'Courier delivery', text: 'Free' },
];

const paymentNote = 'The payment goes through a secure payment system.';

export const paymentMethods: (PaymentOption & { details?: string })[] = [
  {
    value: 'card',
    label: 'Bank card',
    description: paymentNote,
    icon: 'credit-card',
    details: 'You enter the card details on the next page. The money is held until the order ships.',
  },
  {
    value: 'courier',
    label: 'Cash to the courier',
    description: 'Pay when the courier brings the order.',
    icon: 'cash',
    details: 'Have the exact amount ready: couriers do not always carry change.',
  },
  {
    value: 'transfer',
    label: 'Bank transfer',
    description: paymentNote,
    icon: 'bank',
    details: 'We send a payment slip to your email. The order ships when the money arrives, usually in one or two days.',
  },
  {
    value: 'post',
    label: 'Cash on delivery',
    description: 'Pay at the post office when you collect the parcel.',
    icon: 'truck',
  },
  {
    value: 'wallet',
    label: 'Digital wallet',
    description: paymentNote,
    icon: 'wallet',
    details: 'You confirm the payment in your wallet app. The order ships the same day.',
  },
  { value: 'mobile', label: 'Mobile payment', description: 'Pay from your phone balance.', icon: 'mobile' },
  { value: 'terminal', label: 'Payment terminal', description: 'Pay in cash at any terminal in town.', icon: 'receipt' },
  { value: 'gift', label: 'Gift card', description: 'Pay with an eStore gift card.', icon: 'gift' },
  { value: 'other', label: 'Other methods', description: 'Not available for this order.', icon: 'dots', disabled: true },
];

export const checkoutCustomer = {
  name: 'Alex Morgan',
  phone: '8 (900) 555-01-99',
  email: 'alex@example.com',
  delivery: 'Courier to 12 Elm Street, flat 4, Riverside',
  comment: 'Please deliver before 17:00.\nThe door code is 945.',
  changeHref: '#contact',
};
