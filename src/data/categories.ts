// Local mock data: the shelves of the campus store.

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image:
      'https://images.unsplash.com/photo-1567855354833-ac2c4f967b0c?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image:
      'https://images.unsplash.com/photo-1767877609689-beff32b9c0ac?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1511377107391-116a9d5d20b5?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'bottles-mugs',
    name: 'Bottles & Mugs',
    image:
      'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image:
      'https://images.unsplash.com/photo-1463620910506-d0458143143e?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'lab-gear',
    name: 'Lab Gear',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80&auto=format&fit=crop',
  },
];
