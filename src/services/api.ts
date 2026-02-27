import { getConfig } from "@/config";

export interface ApiOutlet {
  id: number;
  name: string;
  openTime: string;
  closeTime: string;
  latitude: string | null;
  longitude: string | null;
}

export interface ApiMenu {
  id: number;
  name: string;
  description: string;
  image: string;
  status: boolean;
}

export interface ApiMenuItemVariation {
  id: number;
  menuItemId: number;
  size: string | null;
  price: string | null;
}

export interface ApiMenuItem {
  id: number;
  name: string;
  menuId: number;
  basePrice: string | null;
  image: string;
  status: boolean;
  Menu: { id: number; name: string };
  MenuItemVariations: ApiMenuItemVariation[];
}

export interface ApiDealItem {
  menuItemVariationId: number;
  size: string;
  price: string;
  menuItem: { id: number; name: string };
}

export interface ApiDealMenu {
  menuId: number;
  name: string;
  menuItems: ApiDealItem[];
}

export interface ApiDeal {
  id: number;
  name: string;
  description: string;
  price: string;
  quantity: number;
  status: boolean;
  image: string;
  items: ApiDealMenu[];
}

export interface ApiMenuItemsResponse {
  success: boolean;
  menuItems: ApiMenuItem[];
  deals: ApiDeal[];
}

export const getImageUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // In dev, Vite proxy handles /uploads; in prod, prepend API_BASE
  const base = import.meta.env.DEV ? "" : getConfig().API_BASE;
  return `${base}${path}`;
};

export const fetchOutlets = async (): Promise<ApiOutlet[]> => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/outlets/List`);
  if (!res.ok) throw new Error("Failed to fetch outlets");
  return res.json();
};

export const fetchMenus = async (outletId: number): Promise<ApiMenu[]> => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/menus/${outletId}`);
  if (!res.ok) throw new Error("Failed to fetch menus");
  const data = await res.json();
  return data.menus || [];
};

export const fetchMenuItemsAndDeals = async (outletId: number): Promise<{ menuItems: ApiMenuItem[]; deals: ApiDeal[] }> => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/menueItems/${outletId}`);
  if (!res.ok) throw new Error("Failed to fetch menu items");
  const data: ApiMenuItemsResponse = await res.json();
  return { menuItems: data.menuItems || [], deals: data.deals || [] };
};

// Keep backward compat
export const fetchMenuItems = async (outletId: number): Promise<ApiMenuItem[]> => {
  const { menuItems } = await fetchMenuItemsAndDeals(outletId);
  return menuItems;
};

export const loginUser = async (email: string, password: string) => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
};

export const registerUser = async (email: string, password: string) => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/lregister`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Registration failed");
  return res.json();
};

export interface OrderItemPayload {
  itemid: string;
  sectionId: number;
  variationId: number;
  title: string;
  sectionName: string;
  variation: string;
  price: string;
  quantity: number;
  flavor: string[];
  isdeal: boolean;
  subTotal: string;
  deliveryCharge: string;
}

export interface OrderPayload {
  customerName: string;
  address: string;
  phone: string;
  instructions: string;
  items: OrderItemPayload[];
  outletId: number;
  deliveryCharge: number;
  tax: number;
  subTotal: number;
  total: number;
}

export const placeOrder = async (token: string, payload: OrderPayload) => {
  const { API_BASE } = getConfig();
  const res = await fetch(`${API_BASE}/api/onlineOrder`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Order failed");
  return res.json();
};
