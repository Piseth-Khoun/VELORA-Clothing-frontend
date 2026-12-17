import type { Cart, Customer, Order, Product } from "../types";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/$/, "");
const TOKEN_KEY = "offset-club-access-token";
const REFRESH_TOKEN_KEY = "offset-club-refresh-token";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getAccessToken() {
  return typeof window === "undefined"
    ? null
    : window.sessionStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.sessionStorage.setItem(TOKEN_KEY, token);
  else {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}

export function setAuthTokens(
  accessToken: string,
  refreshToken: string | null,
) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(TOKEN_KEY, accessToken);
  if (refreshToken)
    window.sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  else window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  return request<T>(path, init, true);
}

async function request<T>(
  path: string,
  init: RequestInit,
  allowRefresh: boolean,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");
  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/v1${path}`, {
      ...init,
      headers,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Cannot reach the Offset Club API. Check that the backend is running.",
      0,
    );
  }

  const body = (await response.json().catch(() => ({}))) as {
    data?: T;
    message?: string;
    error?: string;
  };
  const isOneShotAuthRequest =
    /^\/auth\/(refresh|login|register|forgot-password|reset-password)(\/|$)/.test(
      path,
    );
  if (
    response.status === 401 &&
    allowRefresh &&
    typeof window !== "undefined" &&
    !isOneShotAuthRequest
  ) {
    const refreshToken = window.sessionStorage.getItem(REFRESH_TOKEN_KEY);
    if (refreshToken) {
      try {
        const refreshed = await fetch(`${API_URL}/api/v1/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: refreshToken }),
          cache: "no-store",
        });
        const result = (await refreshed.json()) as {
          data?: { access_token: string; refresh_token: string };
        };
        if (refreshed.ok && result.data) {
          setAuthTokens(result.data.access_token, result.data.refresh_token);
          return request<T>(path, init, false);
        }
      } catch {
        setAccessToken(null);
        throw new ApiError("Your session expired. Please sign in again.", 401);
      }
    }
    setAccessToken(null);
  }
  if (!response.ok)
    throw new ApiError(
      body.message ?? body.error ?? "The request could not be completed.",
      response.status,
    );
  return (body.data ?? body) as T;
}

export const productsApi = {
  list: (query = "") =>
    apiRequest<Product[]>(`/products${query ? `?${query}` : ""}`),
  get: (id: string) =>
    apiRequest<Product>(`/products/${encodeURIComponent(id)}`),
};

export const authApi = {
  register: (input: {
    email: string;
    password: string;
    full_name: string;
    phone?: string;
  }) =>
    apiRequest<{
      access_token: string | null;
      refresh_token: string | null;
      user: Customer;
    }>("/auth/register", { method: "POST", body: JSON.stringify(input) }),
  login: (input: { email: string; password: string }) =>
    apiRequest<{ access_token: string; refresh_token: string; user: Customer }>(
      "/auth/login",
      { method: "POST", body: JSON.stringify(input) },
    ),
  refresh: (refresh_token: string) =>
    apiRequest<{ access_token: string; refresh_token: string }>(
      "/auth/refresh",
      { method: "POST", body: JSON.stringify({ refresh_token }) },
    ),
  me: () => apiRequest<Customer>("/auth/me"),
  updateProfile: (input: { full_name: string; phone?: string }) =>
    apiRequest<Customer>("/auth/me", {
      method: "PATCH",
      body: JSON.stringify(input),
    }),
  logout: () =>
    apiRequest<{ message: string }>("/auth/logout", { method: "POST" }),
  forgotPassword: (email: string) =>
    apiRequest<{ message: string }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  resetPassword: (token_hash: string, password: string) =>
    apiRequest<{ message: string }>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ token_hash, password }),
    }),
};

export const cartApi = {
  get: () => apiRequest<Cart>("/cart"),
  add: (variant_id: string, quantity: number) =>
    apiRequest<Cart>("/cart/items", {
      method: "POST",
      body: JSON.stringify({ variant_id, quantity }),
    }),
  update: (id: string, quantity: number) =>
    apiRequest<Cart>(`/cart/items/${id}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    }),
  remove: (id: string) =>
    apiRequest<Cart>(`/cart/items/${id}`, { method: "DELETE" }),
};

export const ordersApi = {
  list: () => apiRequest<Order[]>("/orders"),
  get: (id: string) => apiRequest<Order>(`/orders/${encodeURIComponent(id)}`),
  create: (input: {
    address: Record<string, string>;
    payment_method: "cod" | "aba_payway" | "khqr";
    coupon_code?: string;
  }) =>
    apiRequest<Order>("/orders", {
      method: "POST",
      body: JSON.stringify(input),
    }),
};

export const adminApi = {
  dashboard: () => apiRequest<Record<string, number>>("/admin/dashboard"),
  orders: () => apiRequest<Order[]>("/admin/orders"),
  customers: () => apiRequest<Customer[]>("/admin/customers"),
  inventory: () =>
    apiRequest<
      Array<{
        id: string;
        sku: string;
        size: string;
        color: string;
        stock_quantity: number;
        products: { id: string; name: string; slug: string };
      }>
    >("/admin/inventory"),
  updateShipping: (
    id: string,
    input: { shipping_carrier: string; tracking_number: string },
  ) =>
    apiRequest<{
      id: string;
      status: string;
      shipping_carrier: string;
      tracking_number: string;
    }>(`/orders/${id}/shipping`, {
      method: "PATCH",
      body: JSON.stringify(input),
    }),
  updateOrderStatus: (id: string, status: string) =>
    apiRequest<Order>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  updateInventory: (id: string, stock_quantity: number) =>
    apiRequest<{ id: string; stock_quantity: number }>(
      `/admin/inventory/${id}`,
      { method: "PUT", body: JSON.stringify({ stock_quantity }) },
    ),
};

export const wishlistApi = {
  list: () => apiRequest<Array<{ id: string; products: Product }>>("/wishlist"),
  add: (product_id: string) =>
    apiRequest<{ id: string }>("/wishlist/items", {
      method: "POST",
      body: JSON.stringify({ product_id }),
    }),
  remove: (id: string) =>
    apiRequest<void>(`/wishlist/items/${id}`, { method: "DELETE" }),
};
