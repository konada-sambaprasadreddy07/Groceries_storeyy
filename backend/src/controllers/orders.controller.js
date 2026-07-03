import { nanoid } from "nanoid";
import { db, getOrCreateCart } from "../store/db.js";
import { ApiError } from "../middleware/errorHandler.js";
import { serializeCart } from "./cart.controller.js";

const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 50;
const TAX_RATE = 0.07;

export function createOrder(req, res) {
  const cartId = req.params.cartId;
  const { customer } = req.body;

  const lines = getOrCreateCart(cartId);
  if (lines.length === 0) throw new ApiError(400, "Cart is empty, nothing to order");
  if (!customer?.name || !customer?.address) {
    throw new ApiError(400, "Customer name and delivery address are required");
  }

  const cart = serializeCart(cartId, lines);
  const delivery = cart.subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = +(cart.subtotal * TAX_RATE).toFixed(2);
  const total = +(cart.subtotal + delivery + tax).toFixed(2);

  const order = {
    id: nanoid(8).toUpperCase(),
    createdAt: new Date().toISOString(),
    customer,
    items: cart.items,
    subtotal: cart.subtotal,
    delivery,
    tax,
    total,
    status: "confirmed",
    etaMinutes: 45,
  };

  db.orders.set(order.id, order);
  lines.length = 0; // empty the cart after checkout

  res.status(201).json({ order });
}

export function getOrder(req, res) {
  const order = db.orders.get(req.params.orderId);
  if (!order) throw new ApiError(404, `No order with id ${req.params.orderId}`);
  res.json({ order });
}
