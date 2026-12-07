// Local mock data: every product on the CampusStore shelves.
// categoryId must match a Category id from categories.ts.

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number; // in rupees; the ₹ sign is added in the UI
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'spiral-notebook',
    categoryId: 'stationery',
    name: 'Spiral Notebook A5',
    price: 60,
    quantity: '200 pages',
    image:
      'https://images.unsplash.com/photo-1616627981431-ed306bb11ac0?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'gel-pen-pack',
    categoryId: 'stationery',
    name: 'Pastel Gel Pens',
    price: 50,
    quantity: 'Pack of 5',
    image:
      'https://images.unsplash.com/photo-1567855354833-ac2c4f967b0c?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'highlighter-set',
    categoryId: 'stationery',
    name: 'Highlighter Set',
    price: 120,
    quantity: '4 markers',
    image:
      'https://images.unsplash.com/photo-1784524314355-525c6783b55f?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'sticky-notes',
    categoryId: 'stationery',
    name: 'Sticky Notes',
    price: 45,
    quantity: '100 sheets',
    image:
      'https://images.unsplash.com/photo-1580934174026-8142803ebb5b?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'granola-bars',
    categoryId: 'snacks',
    name: 'Oat Granola Bars',
    price: 90,
    quantity: 'Pack of 3',
    image:
      'https://images.unsplash.com/photo-1633360821154-1935fb5671e6?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'roasted-peanuts',
    categoryId: 'snacks',
    name: 'Roasted Peanuts',
    price: 35,
    quantity: '150 g',
    image:
      'https://images.unsplash.com/photo-1549978113-29eb25c8177f?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'trail-mix',
    categoryId: 'snacks',
    name: 'Exam-Night Trail Mix',
    price: 110,
    quantity: '200 g',
    image:
      'https://images.unsplash.com/photo-1767877609689-beff32b9c0ac?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'instant-noodles',
    categoryId: 'snacks',
    name: 'Midnight Masala Noodles',
    price: 20,
    quantity: '1 cup',
    image:
      'https://images.unsplash.com/photo-1684011716915-e533f2cff14f?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'scientific-calculator',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 895,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1511377107391-116a9d5d20b5?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'desk-lamp',
    categoryId: 'study-gear',
    name: 'Clip-on Desk Lamp',
    price: 549,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1510074468346-504b4d8a8630?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'earphones',
    categoryId: 'study-gear',
    name: 'Wired Earphones',
    price: 399,
    quantity: '1 pair',
    image:
      'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'headphones',
    categoryId: 'study-gear',
    name: 'Library-Quiet Headphones',
    price: 1499,
    quantity: '1 pair',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'steel-water-bottle',
    categoryId: 'bottles-mugs',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'coffee-mug',
    categoryId: 'bottles-mugs',
    name: 'Lecture Coffee Mug',
    price: 199,
    quantity: '300 ml',
    image:
      'https://images.unsplash.com/7/color-correct-coffee.JPG?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'laundry-bag',
    categoryId: 'room-essentials',
    name: 'Mesh Laundry Bag',
    price: 149,
    quantity: '1 piece',
    image:
      'https://images.unsplash.com/photo-1582735689283-7b70dbe630ea?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'cushion-pillow',
    categoryId: 'room-essentials',
    name: 'Hostel Pillow',
    price: 279,
    quantity: '1 piece',
    image:
      'https://images.unsplash.com/photo-1517912172058-994f5e342dca?w=400&q=80&auto=format&fit=crop',
  },
];
