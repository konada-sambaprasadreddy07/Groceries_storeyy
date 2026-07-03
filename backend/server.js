import express from "express";
import cors from "cors";
import morgan from "morgan";

import productsRouter from "./src/routes/products.routes.js";
import cartRouter from "./src/routes/cart.routes.js";
import ordersRouter from "./src/routes/orders.routes.js";
import { notFoundHandler, errorHandler } from "./src/middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", ordersRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Greenfield Market API listening on http://localhost:${PORT}`);
});
