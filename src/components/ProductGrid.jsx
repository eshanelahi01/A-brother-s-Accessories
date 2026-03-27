import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";

export default function ProductGrid({ products, title, subtitle }) {
  const { addToCart } = useCart();

  return (
    <section className="section-block section-block--light">
      {(title || subtitle) && (
        <div className="section-copy section-copy--centered">
          {title ? <h2>{title}</h2> : null}
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      )}
      <div className="product-grid product-grid--five">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
      <div className="section-link-row">
        <Link className="section-link" to="/shop">View All</Link>
      </div>
    </section>
  );
}
