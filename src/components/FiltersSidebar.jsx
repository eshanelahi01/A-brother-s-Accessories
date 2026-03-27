import { categories } from "../data/content";

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function FiltersSidebar({ filters, onChange, horizontal = false }) {
  return (
    <aside className={`filters-card ${horizontal ? "filters-card--horizontal" : ""}`}>
      <div className="filters-group">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Search accessories"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
        />
      </div>

      <div className="filters-group">
        <label htmlFor="category">Category</label>
        <select id="category" value={filters.category} onChange={(event) => onChange("category", event.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-group two-column">
        <div>
          <label htmlFor="minPrice">Min price</label>
          <input
            id="minPrice"
            type="number"
            min="0"
            step="100"
            value={filters.minPrice}
            onChange={(event) => onChange("minPrice", Number(event.target.value) || 0)}
          />
        </div>
        <div>
          <label htmlFor="maxPrice">Max price</label>
          <input
            id="maxPrice"
            type="number"
            min="0"
            step="100"
            value={filters.maxPrice}
            onChange={(event) => onChange("maxPrice", Number(event.target.value) || 0)}
          />
        </div>
      </div>

      <div className="filters-group">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={filters.sortBy} onChange={(event) => onChange("sortBy", event.target.value)}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <label className="check-row">
        <input type="checkbox" checked={filters.inStockOnly} onChange={(event) => onChange("inStockOnly", event.target.checked)} />
        <span>In stock only</span>
      </label>

      <label className="check-row">
        <input type="checkbox" checked={filters.saleOnly} onChange={(event) => onChange("saleOnly", event.target.checked)} />
        <span>Sale items only</span>
      </label>
    </aside>
  );
}

