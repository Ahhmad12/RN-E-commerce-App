import type { Product } from '../types/product';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Minimal Desk Lamp',
    priceCents: 4999,
    currency: 'USD',
    description:
      'Warm LED, dimmable touch control, aluminum body. Fits small desks and bedside tables.',
    imageUrl: 'https://picsum.photos/seed/lamp/800/800',
  },
  {
    id: '2',
    title: 'Wireless Earbuds',
    priceCents: 12999,
    currency: 'USD',
    description:
      'Active noise cancellation, 28h total battery with case, IPX4 splash resistance.',
    imageUrl: 'https://picsum.photos/seed/earbuds/800/800',
  },
  {
    id: '3',
    title: 'Ceramic Pour-Over Set',
    priceCents: 3899,
    currency: 'USD',
    description:
      'V60-style dripper, server, and filters for a clean cup at home or office.',
    imageUrl: 'https://picsum.photos/seed/coffee/800/800',
  },
  {
    id: '4',
    title: 'Everyday Backpack',
    priceCents: 8999,
    currency: 'USD',
    description:
      'Padded laptop sleeve, water-resistant shell, luggage pass-through strap.',
    imageUrl: 'https://picsum.photos/seed/bag/800/800',
  },
  {
    id: '5',
    title: 'Running Sneakers',
    priceCents: 10900,
    currency: 'USD',
    description:
      'Lightweight mesh upper, cushioned midsole, reflective heel tab for low light.',
    imageUrl: 'https://picsum.photos/seed/shoes/800/800',
  },
  {
    id: '6',
    title: 'Stainless Water Bottle',
    priceCents: 3299,
    currency: 'USD',
    description:
      'Double-wall vacuum insulation, 24oz capacity, leak-proof twist cap.',
    imageUrl: 'https://picsum.photos/seed/bottle/800/800',
  },
];
