import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FiltersSidebar from "../components/FiltersSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";
import { filterProducts } from "../lib/catalog";

const defaultFilters = {
  search: "",
  category: "",
  minPrice: 0,
  maxPrice: 10000,
  sortBy: "popularity",
  inStockOnly: false,
  saleOnly: false,
};

export default function ShopPage({ initialCategory = "", horizontalFilters = false }) {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    ...defaultFilters,
    category: initialCategory || searchParams.get("category") || "",
    search: searchParams.get("q") || "",
  });

  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters]);

  function handleChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="page-shell page-grid">
      <div className="page-intro page-intro--catalog">
        <span className="eyebrow">All products</span>
        <h1>Browse our complete accessories collection.</h1>
        <p>Search by keyword, filter by category, and shop with a familiar storefront flow.</p>
      </div>

      <div className={`catalog-layout ${horizontalFilters ? "catalog-layout--stacked" : ""}`}>
        <FiltersSidebar
          filters={filters}
          onChange={handleChange}
          horizontal={horizontalFilters}
        />
        <div>
          <div className="catalog-results">
            <strong>{filteredProducts.length} products found</strong>
            <span>Use search, category, stock, and sale filters to narrow your selection.</span>
          </div>

          {filteredProducts.length ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <EmptyState
              title="No products matched your filters"
              copy="Try a wider price range or remove one of the active filters to see more items."
            />
          )}
        </div>
      </div>
    </section>
  );
}


