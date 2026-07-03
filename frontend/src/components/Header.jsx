import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Header({ query, onQueryChange }) {
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <a className="brand" href="/">
          <span className="brand__mark">Greenfield Market</span>
          <span className="brand__tag">Same-day harvest</span>
        </a>

        <form className="search-form" onSubmit={handleSubmit} role="search">
          <input
            type="search"
            placeholder="Search tomatoes, sourdough, coffee..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>

        <button className="cart-button" onClick={openCart} aria-label="Open cart">
          🧺 Cart
          <span className="cart-button__count">{itemCount}</span>
        </button>
      </div>
    </header>
  );
}
