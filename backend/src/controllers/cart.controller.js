import { getOrCreateCart, findProduct } from "../store/db.js";
import { ApiError } from "../middleware/errorHandler.js";

function serializeCart(cartId, lines) {
  const items = lines.map(({ productId, qty }) => {
    const product = findProduct(productId);
    return {
      productId,
      qty,
      product,
      lineTotal: product ? +(product.price * qty).toFixed(2) : 0,
    };
  });
  const subtotal = +items.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2);
  return { cartId, items, subtotal };
}

export function getCart(req, res) {
  const cartId = req.params.cartId;
  const lines = getOrCreateCart(cartId);
  res.json(serializeCart(cartId, lines));
}

export function addToCart(req, res) {
  const cartId = req.params.cartId;
  const { productId, qty = 1 } = req.body;

  const product = findProduct(productId);
  if (!product) throw new ApiError(404, `No product with id ${productId}`);
  if (qty < 1) throw new ApiError(400, "Quantity must be at least 1");

  const lines = getOrCreateCart(cartId);
  const existing = lines.find((l) => l.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    lines.push({ productId, qty });
  }

  res.status(201).json(serializeCart(cartId, lines));
}

export function updateCartLine(req, res) {
  const cartId = req.params.cartId;
  const { productId } = req.params;
  const { qty } = req.body;

  const lines = getOrCreateCart(cartId);
  const line = lines.find((l) => l.productId === productId);
  if (!line) throw new ApiError(404, `${productId} is not in this cart`);

  if (qty <= 0) {
    const idx = lines.indexOf(line);
    lines.splice(idx, 1);
  } else {
    line.qty = qty;
  }

  res.json(serializeCart(cartId, lines));
}

export function removeCartLine(req, res) {
  const cartId = req.params.cartId;
  const { productId } = req.params;
  const lines = getOrCreateCart(cartId);
  const idx = lines.findIndex((l) => l.productId === productId);
  if (idx !== -1) lines.splice(idx, 1);
  res.json(serializeCart(cartId, lines));
}

export function clearCart(req, res) {
  const cartId = req.params.cartId;
  const lines = getOrCreateCart(cartId);
  lines.length = 0;
  res.json(serializeCart(cartId, lines));
}

export { serializeCart };
