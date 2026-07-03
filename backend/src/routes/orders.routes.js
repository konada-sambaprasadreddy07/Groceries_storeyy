import { Router } from "express";
import { createOrder, getOrder } from "../controllers/orders.controller.js";

const router = Router();

router.post("/:cartId", createOrder);
router.get("/detail/:orderId", getOrder);

export default router;
