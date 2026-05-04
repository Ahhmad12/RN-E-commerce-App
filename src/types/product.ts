export type Product = {
  id: string;
  title: string;
  priceCents: number;
  currency: string;
  description: string;
  imageUrl: string;
};

export type CartLine = {
  product: Product;
  quantity: number;
};
