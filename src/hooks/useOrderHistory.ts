import { useCallback, useState, useEffect } from "react";

export interface OrderRecord {
  id: string;
  date: string;
  items: { name: string; quantity: number; price: number; size?: string }[];
  total: number;
  subtotal: number;
  tax: number;
  delivery: number;
  address: string;
  phone: string;
  customerName: string;
  instructions: string;
  status: string;
  outletName: string;
}

const getOrders = (): OrderRecord[] => {
  const saved = localStorage.getItem("order_history");
  return saved ? JSON.parse(saved) : [];
};

// Simple event-based approach instead of useSyncExternalStore
let listeners: Array<() => void> = [];
const notify = () => listeners.forEach((l) => l());

export const useOrderHistory = () => {
  const [orders, setOrders] = useState<OrderRecord[]>(getOrders);

  useEffect(() => {
    const handler = () => setOrders(getOrders());
    listeners.push(handler);
    return () => {
      listeners = listeners.filter((l) => l !== handler);
    };
  }, []);

  const addOrder = useCallback((order: OrderRecord) => {
    const prev = getOrders();
    const next = [order, ...prev];
    localStorage.setItem("order_history", JSON.stringify(next));
    setOrders(next);
    notify();
  }, []);

  return { orders, addOrder };
};
