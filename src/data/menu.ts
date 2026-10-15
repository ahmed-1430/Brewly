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
  { name: 'Iced Caramel Latte', category: 'Signature', notes: 'Iced / caramel drizzle / whipped cream', description: 'An iced milk coffee topped with whipped cream and caramel drizzle for a sweeter coffee moment.', image: '/images/menu/iced-caramel-latte.webp', imageAlt: 'Iced caramel latte topped with whipped cream and caramel drizzle', imagePosition: '50% 85%', photographer: 'vii wolves', source: 'https://www.pexels.com/photo/photograph-of-a-drink-with-caramel-11234324/' },
  { name: 'Espresso', category: 'Espresso', notes: 'Concentrated / crema / short cup', description: 'A small, concentrated coffee with a golden crema. Deep aroma and a lingering finish.', image: '/images/menu/espresso.webp', imageAlt: 'Espresso with golden crema in a cup and saucer against a dark background', imagePosition: '50% 50%', photographer: 'Alex Souza', source: 'https://www.pexels.com/photo/cup-of-espresso-on-a-saucer-20884081/' },
  { name: 'Cappuccino', category: 'Espresso', notes: 'Espresso / steamed milk / milk foam', description: 'Espresso and steamed milk beneath a soft crown of foam, with a delicate latte-art finish.', image: '/images/menu/cappuccino.webp', imageAlt: 'Cappuccino with latte art beside a chocolate croissant', imagePosition: '50% 35%', photographer: 'archisude', source: 'https://www.pexels.com/photo/close-up-of-a-cappuccino-and-a-croissant-with-chocolate-and-strawberries-19886168/' },
  { name: 'Americano', category: 'Espresso', notes: 'Black coffee / hot water / full cup', description: 'Espresso lengthened with hot water for a black coffee with a lighter body and a clean finish.', image: '/images/menu/americano.webp', imageAlt: 'Black coffee with a light crema in a ceramic cup', imagePosition: '50% 50%', photographer: 'Jubair Bin Iqbal', source: 'https://www.pexels.com/photo/black-coffee-27551707/' },
  { name: 'Iced Latte', category: 'Iced', notes: 'Espresso / milk / ice', description: 'Layers of espresso and cold milk over ice. Smooth, cooling and gently rounded.', image: '/images/menu/iced-latte.webp', imageAlt: 'Layered iced latte with milk and visible ice cubes in a clear glass', imagePosition: '50% 50%', photographer: 'Su La Pyae', source: 'https://www.pexels.com/photo/glass-of-iced-latte-with-ice-cubes-20220698/' },
  { name: 'Cold Brew', category: 'Iced', notes: 'Slow steeped / served over ice / black', description: 'Coffee steeped slowly in cool water and served over ice, without milk, for a mellow black coffee.', image: '/images/menu/cold-brew.webp', imageAlt: 'Black cold brew coffee being poured into a glass with ice and a metal straw', imagePosition: '50% 50%', photographer: 'Hai Pham', source: 'https://www.pexels.com/photo/a-person-pouring-coffee-in-the-glass-13549430/' },
  { name: 'Pour-over', category: 'Slow brew', notes: 'Paper filter / hand poured / slow ritual', description: 'Hot water poured through freshly ground coffee in a paper filter. A careful brewing ritual with a clear, delicate cup.', image: '/images/menu/pour-over.webp', imageAlt: 'Coffee brewing through a ceramic pour-over dripper into a cup', imagePosition: '50% 50%', photographer: 'Olha Ruskykh', source: 'https://www.pexels.com/photo/white-ceramic-cup-with-a-coffee-dripper-6166828/' },
  { name: 'Butter Croissant', category: 'Pastries', notes: 'Laminated pastry / butter / golden layers', description: 'A golden, flaky croissant with butter and jam on the side. A simple companion to your coffee.', image: '/images/menu/croissant.webp', imageAlt: 'A golden croissant served on a plate with butter and jam', imagePosition: '50% 50%', photographer: 'Nadin Sh', source: 'https://www.pexels.com/photo/plate-with-croissant-15937218/' },
  { name: 'Chocolate & Strawberry Tart', category: 'Pastries', notes: 'Chocolate filling / pastry / strawberry', description: 'A chocolate tart in a pastry shell, finished with strawberry and a light scattering of crumbs.', image: '/images/menu/chocolate-tart.webp', imageAlt: 'Chocolate tart topped with a strawberry and pastry crumbles on a plate', imagePosition: '50% 50%', photographer: 'Vero Lova', source: 'https://www.pexels.com/photo/chocolate-tart-with-strawberry-garnish-35450992/' },
] satisfies MenuItem[];

