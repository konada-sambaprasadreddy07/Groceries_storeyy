import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";
import CategoryNav from "../components/CategoryNav.jsx";
import ProductCard from "../components/ProductCard.jsx";

const SEASONAL_PICKS = ["p01", "p12", "p17", "p06"];

export default function Home({ query }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    api
      .getProducts(activeCategory ? { category: activeCategory } : {})
      .then((data) => {
        if (cancelled) return;
        setProducts(data.products);
        setCategories(data.categories);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  const visibleProducts = useMemo(() => {
    if (!query) return products;
    const needle = query.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(needle));
  }, [products, query]);

  const seasonal = useMemo(
    () => SEASONAL_PICKS.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [products]
  );

  return (
    <>
      <section className="harvest-board">
        <div className="container harvest-board__grid">
          <div>
            <p className="harvest-board__eyebrow">Today&rsquo;s Harvest · Delivered by evening</p>
            <h1 className="harvest-board__title">
              Groceries picked <em>this morning</em>, on your counter by tonight.
            </h1>
            <p className="harvest-board__copy">
              We buy direct from growers and bakers within 60 miles, so what lands on your
              doorstep was still on a vine, in an oven, or under a hen this morning.
            </p>
            <div className="harvest-board__stats">
              <div className="harvest-board__stat">
                <strong>24</strong>
                <span>items in stock</span>
              </div>
              <div className="harvest-board__stat">
                <strong>45 min</strong>
                <span>avg. delivery</span>
              </div>
              <div className="harvest-board__stat">
                <strong>$50</strong>
                <span>free delivery over</span>
              </div>
            </div>
          </div>

          <div className="chalkboard" aria-label="Seasonal picks">
            <p className="chalkboard__title">On the chalkboard today</p>
            <ul className="chalkboard__list">
              {seasonal.length > 0
                ? seasonal.map((p) => (
                    <li key={p.id}>
                      <span>{p.emoji} {p.name}</span>
                      <span>${p.price.toFixed(2)}</span>
                    </li>
                  ))
                : ["Loading the board..."].map((t) => <li key={t}><span>{t}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <CategoryNav
        categories={categories}
        active={activeCategory}
        onSelect={setActiveCategory}
      />

      <section className="catalog">
        <div className="container">
          <div className="catalog__heading">
            <h2>{activeCategory ? categories.find((c) => c.slug === activeCategory)?.label : "All products"}</h2>
            <span className="catalog__count">{visibleProducts.length} items</span>
          </div>

          {status === "loading" && <p className="empty-state">Loading the shelves...</p>}
          {status === "error" && (
            <p className="empty-state">
              Couldn&rsquo;t reach the store API. Is the backend running on port 4000?
            </p>
          )}
          {status === "ready" && visibleProducts.length === 0 && (
            <p className="empty-state">No products match &ldquo;{query}&rdquo;.</p>
          )}
          {status === "ready" && visibleProducts.length > 0 && (
            <div className="product-grid">
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
