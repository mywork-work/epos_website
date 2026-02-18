import { useState, useCallback } from "react";

export interface OrderRecord {
  id: string;
  date: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  address: string;
  status: string;
}

export const useOrderHistory = () => {
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const saved = localStorage.getItem("order_history");
    return saved ? JSON.parse(saved) : [];
  });

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      localStorage.setItem("order_history", JSON.stringify(next));
      return next;
    });
  }, []);

  return { orders, addOrder };
};
