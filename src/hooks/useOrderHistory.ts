import { useCallback, useSyncExternalStore } from "react";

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

// Shared external store so all consumers see the same data
let listeners: (() => void)[] = [];
const getSnapshot = (): OrderRecord[] => {
  const saved = localStorage.getItem("order_history");
  return saved ? JSON.parse(saved) : [];
};
const subscribe = (cb: () => void) => {
  listeners.push(cb);
  return () => { listeners = listeners.filter((l) => l !== cb); };
};
const notify = () => listeners.forEach((l) => l());

export const useOrderHistory = () => {
  const orders = useSyncExternalStore(subscribe, getSnapshot);

  const addOrder = useCallback((order: OrderRecord) => {
    const prev = getSnapshot();
    const next = [order, ...prev];
    localStorage.setItem("order_history", JSON.stringify(next));
    notify();
  }, []);

  return { orders, addOrder };
};
