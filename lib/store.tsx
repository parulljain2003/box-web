'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: number;
  qty: number;
  size: string;
  material: string;
  unitPrice: number;
  originalUnitPrice: number;
  pricePaid: number;
  offerTitle: string | null;
}

interface StoreContextType {
  cartCount: number;
  cartItems: CartItem[];
  wishlistCount: number;
  addToCart: (id: number, qty?: number) => void;
  addToCartFull: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateCartQty: (id: number, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = wishlistIds.length;

  const addToCart = (id: number, qty: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id, qty, size: '', material: '', unitPrice: 0, originalUnitPrice: 0, pricePaid: 0, offerTitle: null }];
    });
  };

  const addToCartFull = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => c.id === item.id ? item : c);
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCartQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((c) => c.id === id ? { ...c, qty: c.qty + delta, pricePaid: Math.max(0, (c.qty + delta) * c.unitPrice) } : c)
        .filter((c) => c.qty > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const toggleWishlist = (id: number) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id: number) => wishlistIds.includes(id);

  return (
    <StoreContext.Provider
      value={{ cartCount, cartItems, wishlistCount, addToCart, addToCartFull, removeFromCart, updateCartQty, clearCart, toggleWishlist, isWishlisted }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
