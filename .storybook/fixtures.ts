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
