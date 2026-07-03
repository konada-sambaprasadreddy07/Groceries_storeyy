const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Request to ${path} failed`);
  }
  return data;
}

export const api = {
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/products${qs ? `?${qs}` : ""}`);
  },
  getCart: (cartId) => request(`/cart/${cartId}`),
  addToCart: (cartId, productId, qty = 1) =>
    request(`/cart/${cartId}/items`, {
      method: "POST",
      body: JSON.stringify({ productId, qty }),
    }),
  updateCartLine: (cartId, productId, qty) =>
    request(`/cart/${cartId}/items/${productId}`, {
      method: "PATCH",
      body: JSON.stringify({ qty }),
    }),
  removeCartLine: (cartId, productId) =>
    request(`/cart/${cartId}/items/${productId}`, { method: "DELETE" }),
  placeOrder: (cartId, customer) =>
    request(`/orders/${cartId}`, {
      method: "POST",
      body: JSON.stringify({ customer }),
    }),
  getOrder: (orderId) => request(`/orders/detail/${orderId}`),
};
