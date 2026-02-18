const API_BASE = "http://72.60.28.176:3004";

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

export interface ApiMenuItemsResponse {
  success: boolean;
  menuItems: ApiMenuItem[];
  deals: any[];
}

export const getImageUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_BASE}${path}`;
};

export const fetchOutlets = async (): Promise<ApiOutlet[]> => {
  const res = await fetch(`${API_BASE}/api/outlets/List`);
  if (!res.ok) throw new Error("Failed to fetch outlets");
  return res.json();
};

export const fetchMenus = async (outletId: number): Promise<ApiMenu[]> => {
  const res = await fetch(`${API_BASE}/api/menus/${outletId}`);
  if (!res.ok) throw new Error("Failed to fetch menus");
  const data = await res.json();
  return data.menus || [];
};

export const fetchMenuItems = async (outletId: number): Promise<ApiMenuItem[]> => {
  const res = await fetch(`${API_BASE}/api/menueItems/${outletId}`);
  if (!res.ok) throw new Error("Failed to fetch menu items");
  const data: ApiMenuItemsResponse = await res.json();
  return data.menuItems || [];
};

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
};

export const registerUser = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/api/lregister`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Registration failed");
  return res.json();
};

export interface OrderPayload {
  customerName: string;
  address: string;
  phone: string;
  instructions: string;
  menuItemIds: number[];
  dealInfo: any;
  outletId: number;
  deliveryCharge: number;
  tax: number;
  subTotal: number;
  total: number;
}

export const placeOrder = async (token: string, payload: OrderPayload) => {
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
