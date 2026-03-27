import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency, formatRating } from "../lib/format";

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const stars = "★".repeat(Math.round(product.rating));
  const ctaLabel = product.stock > 0 ? (product.oldPrice ? "Add to cart" : "Select options") : "Out of stock";

  function handleAddToCart() {
    if (product.stock <= 0) return;
    onAddToCart(product, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="product-card product-card--marketplace">
      <div className="product-card__top">
        {product.isSale ? <span className="sale-badge">Sale!</span> : null}
        <Link className="product-media" to={`/product/${product.slug}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
      </div>

      <div className="product-card__content">
        <h3>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="product-rating">{stars || formatRating(product.rating)}</div>

        <div className="price-row price-row--marketplace">
          {product.oldPrice ? <s>{formatCurrency(product.oldPrice)}</s> : null}
          <strong>{formatCurrency(product.price)}</strong>
        </div>

        <button className="card-cta" type="button" onClick={handleAddToCart} disabled={product.stock <= 0}>
          {added ? "Added" : ctaLabel}
        </button>
      </div>
    </article>
  );
}
