import { db, findProduct } from "../store/db.js";
import { ApiError } from "../middleware/errorHandler.js";

export function listProducts(req, res) {
  const { category, q } = req.query;
  let results = db.products;

  if (category) {
    results = results.filter((p) => p.category === category);
  }
  if (q) {
    const needle = q.toLowerCase();
    results = results.filter((p) => p.name.toLowerCase().includes(needle));
  }

  res.json({ products: results, categories: db.categories });
}

export function getProduct(req, res) {
  const product = findProduct(req.params.id);
  if (!product) throw new ApiError(404, `No product with id ${req.params.id}`);
  res.json({ product });
}

export function listCategories(req, res) {
  res.json({ categories: db.categories });
}
