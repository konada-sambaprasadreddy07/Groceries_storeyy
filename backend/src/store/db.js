import { products, categories } from "../data/products.js";

// A tiny in-memory "database". Restarting the server resets everything —
// swap this module for a real database layer (Postgres, Mongo, etc.)
// without touching the routes/controllers above it.

const carts = new Map(); // cartId -> [{ productId, qty }]
const orders = new Map(); // orderId -> order

export const db = {
  products,
  categories,
  carts,
  orders,
};

export function getOrCreateCart(cartId) {
  if (!carts.has(cartId)) carts.set(cartId, []);
  return carts.get(cartId);
}

export function findProduct(productId) {
  return products.find((p) => p.id === productId);
}
