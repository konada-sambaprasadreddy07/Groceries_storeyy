import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addItem, loading } = useCart();

  return (
    <article className="product-card">
      <div className="product-card__crate">
        <span aria-hidden="true">{product.emoji}</span>
        {product.stamp && (
          <span className={`product-card__stamp product-card__stamp--${product.stamp}`}>
            {product.stamp}
          </span>
        )}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__blurb">{product.blurb}</p>
        <div className="product-card__footer">
          <div>
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            <span className="product-card__unit">per {product.unit}</span>
          </div>
          <button
            className="add-button"
            disabled={loading}
            onClick={() => addItem(product, 1)}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
