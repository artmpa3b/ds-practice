import type { CategoryNavItem } from '../src/components/organisms/CategoryNav';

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
