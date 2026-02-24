import React, { createContext, useContext, useState, ReactNode } from "react";

export interface CartItemData {
  id: string | number;
  name: string;
  price: number;
  image: string;
  category?: string;
  selectedSize?: string;
  // Extra fields for order API
  itemid?: string;
  sectionId?: number;
  variationId?: number;
  sectionName?: string;
  variation?: string;
  isdeal?: boolean;
  flavor?: string[];
}

export interface CartItem {
  item: CartItemData;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem["item"]) => void;
  removeFromCart: (itemId: string | number) => void;
  updateQuantity: (itemId: string | number, quantity: number) => void;
  totalItems: number;
  totalPrice: number;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const getKey = (item: CartItem["item"]) => `${item.id}-${item.selectedSize || "default"}`;

  const addToCart = (item: CartItem["item"]) => {
    setItems((prev) => {
      const key = getKey(item);
      const existing = prev.find((ci) => getKey(ci.item) === key);
      if (existing) {
        return prev.map((ci) =>
          getKey(ci.item) === key ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string | number) => {
    setItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string | number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity } : ci))
    );
  };

  const totalItems = items.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalPrice = items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const ctx = useContext(CartContext);
  if (ctx === undefined) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
};
