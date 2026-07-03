import { Router } from "express";
import {
  getCart,
  addToCart,
  updateCartLine,
  removeCartLine,
  clearCart,
} from "../controllers/cart.controller.js";

const router = Router();

router.get("/:cartId", getCart);
router.post("/:cartId/items", addToCart);
router.patch("/:cartId/items/:productId", updateCartLine);
router.delete("/:cartId/items/:productId", removeCartLine);
router.delete("/:cartId", clearCart);

export default router;
