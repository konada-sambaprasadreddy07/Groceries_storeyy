export default function CategoryNav({ categories, active, onSelect }) {
  return (
    <nav className="category-nav" aria-label="Product categories">
      <ul className="category-nav__list container">
        <li>
          <button
            className="category-nav__link"
            aria-current={active === "" ? "true" : "false"}
            onClick={() => onSelect("")}
          >
            All
          </button>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <button
              className="category-nav__link"
              aria-current={active === c.slug ? "true" : "false"}
              onClick={() => onSelect(c.slug)}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
