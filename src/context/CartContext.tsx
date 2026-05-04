import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { CartLine, Product } from '../types/product';

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotalCents: number;
  addToCart: (product: Product, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeLine: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setLines(prev => {
      const idx = prev.findIndex(l => l.product.id === product.id);
      if (idx === -1) {
        return [...prev, { product, quantity }];
      }
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + quantity,
      };
      return next;
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setLines(prev => prev.filter(l => l.product.id !== productId));
      return;
    }
    setLines(prev =>
      prev.map(l =>
        l.product.id === productId ? { ...l, quantity } : l,
      ),
    );
  }, []);

  const removeLine = useCallback((productId: string) => {
    setLines(prev => prev.filter(l => l.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const { itemCount, subtotalCents } = useMemo(() => {
    let count = 0;
    let sub = 0;
    for (const line of lines) {
      count += line.quantity;
      sub += line.product.priceCents * line.quantity;
    }
    return { itemCount: count, subtotalCents: sub };
  }, [lines]);

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      subtotalCents,
      addToCart,
      setQuantity,
      removeLine,
      clearCart,
    }),
    [
      lines,
      itemCount,
      subtotalCents,
      addToCart,
      setQuantity,
      removeLine,
      clearCart,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
