export type MenuCategory = 'Starters' | 'Mains' | 'Drinks';

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  prepMinutes: number;
  visual: string;
};

export const menuCategories: MenuCategory[] = ['Starters', 'Mains', 'Drinks'];

export const menuItems: MenuItem[] = [
  {
    id: 'samsa',
    name: 'Uzbek samsa',
    category: 'Starters',
    price: 18000,
    description: 'Flaky pastry filled with seasoned beef and onions, baked until golden.',
    prepMinutes: 25,
    visual: 'SAMSA',
  },
  {
    id: 'achichuk',
    name: 'Achichuk salad',
    category: 'Starters',
    price: 28000,
    description: 'A fresh salad of ripe tomatoes, red onion, herbs, and a little black pepper.',
    prepMinutes: 15,
    visual: 'FRESH',
  },
  {
    id: 'plov',
    name: 'Silk Road plov',
    category: 'Mains',
    price: 55000,
    description: 'Slow-cooked rice with tender beef, carrots, onions, and fragrant spices.',
    prepMinutes: 60,
    visual: 'PLOV',
  },
  {
    id: 'lagman',
    name: 'Hand-pulled lagman',
    category: 'Mains',
    price: 48000,
    description: 'Stretchy noodles served with beef, vegetables, and a warming broth.',
    prepMinutes: 45,
    visual: 'LAGMAN',
  },
  {
    id: 'green-tea',
    name: 'Green tea',
    category: 'Drinks',
    price: 10000,
    description: 'A pot of freshly brewed green tea, served warm.',
    prepMinutes: 5,
    visual: 'TEA',
  },
  {
    id: 'compote',
    name: 'Dried fruit compote',
    category: 'Drinks',
    price: 16000,
    description: 'A chilled, gently sweet drink made with dried fruits.',
    prepMinutes: 5,
    visual: 'FRUIT',
  },
];

export function getMenuItem(id: string | undefined) {
  return menuItems.find((item) => item.id === id);
}
