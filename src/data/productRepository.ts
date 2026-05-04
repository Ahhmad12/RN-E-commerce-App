import { MOCK_PRODUCTS } from './mockProducts';
import type { Product } from '../types/product';

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find(p => p.id === id);
}

export function listProducts(): Product[] {
  return MOCK_PRODUCTS;
}
