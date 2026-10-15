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

] satisfies MenuItem[];