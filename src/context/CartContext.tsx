import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, CartItemKind } from "../types";

interface CartInput {
  id: string;
  title: string;
  price: number;
  kind: CartItemKind;
}

interface CartContextShape {
  items: CartItem[];
  total: number;
  count: number;
  addItem: (input: CartInput) => void;
  removeItem: (id: string, kind: CartItemKind) => void;
  updateQuantity: (id: string, kind: CartItemKind, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "r3s_cart";

const CartContext = createContext<CartContextShape | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      setItems(JSON.parse(raw));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const api = useMemo<CartContextShape>(() => {
    const addItem = (input: CartInput) => {
      setItems((current) => {
        const idx = current.findIndex(
          (item) => item.id === input.id && item.kind === input.kind,
        );
        if (idx === -1) {
          return [...current, { ...input, quantity: 1 }];
        }

        return current.map((item, index) =>
          index === idx ? { ...item, quantity: item.quantity + 1 } : item,
        );
      });
    };

    const removeItem = (id: string, kind: CartItemKind) => {
      setItems((current) =>
        current.filter((item) => !(item.id === id && item.kind === kind)),
      );
    };

    const updateQuantity = (
      id: string,
      kind: CartItemKind,
      quantity: number,
    ) => {
      if (quantity <= 0) {
        removeItem(id, kind);
        return;
      }

      setItems((current) =>
        current.map((item) =>
          item.id === id && item.kind === kind ? { ...item, quantity } : item,
        ),
      );
    };

    const clearCart = () => setItems([]);

    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      total,
      count,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return context;
}
