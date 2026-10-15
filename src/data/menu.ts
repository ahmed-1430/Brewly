export const categories = ['All', 'Signature', 'Espresso', 'Iced', 'Slow brew', 'Pastries'] as const;
export type Category = typeof categories[number];

type MenuItem = {
  name: string;
  category: Category;
  notes: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  photographer: string;
  source: string;
};

// Sample offerings with product-specific stock photography, not Brewly product claims.
export const menu = [
  { name: 'Flat White', category: 'Signature', notes: 'Espresso / steamed milk / microfoam', description: 'Espresso softened with steamed milk and a fine layer of microfoam, finished with latte art.', image: '/images/menu/flat-white.webp', imageAlt: 'Flat white with latte art in a ceramic cup on a wooden table', imagePosition: '50% 62%', photographer: 'Dicky Agustian', source: 'https://www.pexels.com/photo/flat-white-coffee-next-to-laptop-on-wooden-table-34187295/' },
] satisfies MenuItem[];